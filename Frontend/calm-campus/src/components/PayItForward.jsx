import { useState, useEffect, useRef } from "react";

import {
  FiX,
  FiArrowLeft,
  FiArrowRight,
  FiCopy,
  FiShare2,
} from "react-icons/fi";

import "./PayItForward.css";
import { saveKindness } from "../services/kindness";

const kindnessOptions = [
  {
    id: "affirmation",
    icon: "💌",
    title: "Words of Affirmation",
    color: "#f4dce3",
    message:
      "I hope you know how much you are appreciated. I'm proud of you and grateful to have you in my life. 💚",
  },
  {
    id: "comfort",
    icon: "🫶",
    title: "Comfort & Presence",
    color: "#e4ddf2",
    message:
      "Whatever you're going through, you don't have to face it alone. I'm here if you ever need someone by your side.",
  },
  {
    id: "time",
    icon: "🌿",
    title: "Quality Time",
    color: "#d9ebd5",
    message:
      "I'd love to spend some time with you. Would you like to grab a coffee or go for a walk together sometime?",
  },
  {
    id: "gifts",
    icon: "🎁",
    title: "Thoughtful Gifts",
    color: "#f9eac2",
    message:
      "I'd love to surprise you with a little something that makes you smile. What's something you've been craving lately?",
  },
  {
    id: "service",
    icon: "🤝",
    title: "Acts of Service",
    color: "#f3dfce",
    message:
      "Is there anything I can do to make your day a little easier? I'd be happy to help.",
  },
  {
    id: "unsure",
    icon: "✨",
    title: "I'm Not Sure",
    color: "#dcecf1",
    message:
      "Just wanted to check in and see how you're doing. Is there anything that would make you feel supported today? 💚",
  },
];


export default function PayItForward({
  onClose,
  onContinue,
  checkInId = null,
}) {
  const [selected, setSelected] = useState(null);
  const [recipient, setRecipient] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");
  const [shareMethod, setShareMethod] = useState(null);

  const dialogRef = useRef(null);
  const busyRef = useRef(false);
  const recordRef = useRef(null);
  const [busy, setBusy] = useState(false);
  const [saveError, setSaveError] = useState("");

  const persist = async (record) => {
    try {
      const { saved, ...payload } = record;
      await saveKindness(payload);
      record.saved = true;
      setSaveError("");
      setStatus("Kindness action recorded. Thank you for spreading kindness!");
    } catch (error) {
      setSaveError(error.message || "Unable to save kindness action.");
      setStatus("Your copy or share succeeded, but the history could not be saved.");
    }
  };

  const retrySave = async () => {
    if (busyRef.current || !recordRef.current || recordRef.current.saved) return;
    busyRef.current = true;
    setBusy(true);
    try { await persist(recordRef.current); }
    finally { busyRef.current = false; setBusy(false); }
  };

  const resetRecord = () => {
    recordRef.current = null;
    setShareMethod(null);
    setSaveError("");
  };

  const canLeave = () => !busyRef.current &&
    (!recordRef.current || recordRef.current.saved || window.confirm("Kindness history is not saved. Leave without saving?"));

  const handleClose = () => { if (canLeave()) onClose(); };

  // Open an accessible modal

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog.open) {
      dialog.showModal();
    }

    return () => {
      if (dialog.open) {
        dialog.close();
      }
    };
  }, []);

  // Select a kindness petal

  const handleSelect = (option) => {
    if (busyRef.current) return;
    resetRecord();
    setSelected(option);
    setMessage(option.message);
    setStatus("");
    setShareMethod(null);
  };

  // Prepare the personalized message

  const getMessage = () => {
    const name = recipient.trim();

    return [
      name ? `Dear ${name},\n\n` : "",
      message.trim(),
      "\n\nWith a little kindness, from me to you. 💚",
      "\n\nPass a little kindness forward whenever you can.",
      "\nhttps://calm-campus-app.vercel.app/",
    ].join("");
  };

  // Copy kindness message

  const performAction = async (requestedMethod) => {
    if (busyRef.current || !selected || !message.trim()) return;
    if (recordRef.current && !recordRef.current.saved) {
      await retrySave();
      return;
    }
    busyRef.current = true;
    setBusy(true);
    setSaveError("");
    const method = requestedMethod === "share-completed" && navigator.share
      ? "share-completed" : "copied";
    try {
      if (method === "copied") await navigator.clipboard.writeText(getMessage());
      else await navigator.share({ text: getMessage() });
      setShareMethod(method);
      if (!recordRef.current) {
        recordRef.current = {
          kindnessType: selected.id, shareMethod: method, checkInId,
          completionId: crypto.randomUUID(), saved: false,
        };
        await persist(recordRef.current);
      } else {
        setStatus("Message copied or shared. This kindness action is already recorded.");
      }
    } catch (error) {
      if (error.name !== "AbortError") setStatus("Copy or share is unavailable. Please try again.");
    } finally {
      busyRef.current = false;
      setBusy(false);
    }
  };
  const handleCopy = () => performAction("copied");
  const handleShare = () => performAction("share-completed");
  const handleContinue = () => {
    if (!canLeave()) return;
    const record = recordRef.current;
    onContinue({
      kindnessType: record?.saved ? record.kindnessType : null,
      kindnessShareMethod: record?.saved ? record.shareMethod : null,
    });
  };

  return (
    <dialog
      ref={dialogRef}
      className="pf-dialog"
      aria-labelledby="pf-heading"
      onCancel={(event) => {
        event.preventDefault();
        handleClose();
      }}
    >
      <div className="pf-content">

        {/* Close Button */}

        <button
          type="button"
          className="pf-close"
          onClick={handleClose} disabled={busy}
          aria-label="Close Pay It Forward"
        >
          <FiX />
        </button>

        {!selected ? (

          /* FLOWER SELECTION */

          <>

            
<header className="pf-header">

  <span className="pf-eyebrow">
    LET KINDNESS BLOOM
  </span>

  <h1 id="pf-heading">
    Let kindness speak their language.
  </h1>

  <p>
    Everyone experiences care differently.
  </p>

  <p className="pf-preference-question">
    How does the person you have in mind
    prefer to receive kindness?
  </p>

</header>


            <div className="pf-flower">

              {kindnessOptions.map((option, index) => (

                <button
                  key={option.id}
                  type="button"
                  className={`pf-petal pf-petal-${index}`}
                  style={{
                    "--petal-color": option.color,
                  }}
                  onClick={() => handleSelect(option)}
                >

                  <span
                    className="pf-petal-icon"
                    aria-hidden="true"
                  >
                    {option.icon}
                  </span>

                  <span className="pf-petal-title">
                    {option.title}
                  </span>

                </button>

              ))}

              <div
                className="pf-flower-center"
                aria-hidden="true"
              >
                <span>♡</span>
                <small>Kindness</small>
              </div>

            </div>

            <p className="pf-quote">
              Small acts. Meaningful connections.
              Endless ripples.
            </p>

            {saveError && <button type="button" className="pf-secondary-btn" disabled={busy} onClick={retrySave}>Retry saving history</button>}
            <div className="pf-footer">

              <button
                type="button"
                className="pf-skip"
                onClick={handleContinue} disabled={busy}
              >
                Maybe another time
                <FiArrowRight />
              </button>

            </div>

          </>

        ) : (

          /* PERSONALIZED KINDNESS LETTER */

          <>

            <button
              type="button"
              className="pf-back"
              onClick={() => {
                if (!canLeave()) return;
                resetRecord();
                setSelected(null);
                setStatus("");
              }}
            >
              <FiArrowLeft />
              Change kindness
            </button>

            <header className="pf-header">

              <span className="pf-eyebrow">
                A LITTLE GIFT FROM YOU
              </span>

              <h1 id="pf-heading">
                {selected.title}
              </h1>

              <p>
                Make this little moment of kindness
                your own.
              </p>

            </header>

            <div className="pf-letter">

              <div
                className="pf-letter-icon"
                aria-hidden="true"
              >
                {selected.icon}
              </div>

              <label htmlFor="pf-recipient">
                To someone special (optional)
              </label>

              <input
                id="pf-recipient"
                type="text"
                placeholder="Their name"
                value={recipient}
                disabled={busy || !!saveError}
                maxLength={80}
                onChange={(event) => {
                  resetRecord();
                setRecipient(event.target.value);
                  setShareMethod(null);
                  setStatus("");
                }}
              />

              <label htmlFor="pf-message">
                Your kindness message
              </label>

              <textarea
                id="pf-message"
                value={message}
                disabled={busy || !!saveError}
                maxLength={1000}
                placeholder="Write something from your heart..."
                onChange={(event) => {
                  resetRecord();
                setMessage(event.target.value);
                  setShareMethod(null);
                  setStatus("");
                }}
              />

              <div
                className="pf-seal"
                aria-hidden="true"
              >
                ♡
              </div>

              <p className="pf-letter-signature">
                With a little kindness, from me to you.
              </p>

            </div>

            <div className="pf-share-actions">

              <button
                type="button"
                className="pf-secondary-btn"
                onClick={handleCopy}
                disabled={busy || !message.trim()}
              >
                <FiCopy />
                Copy Message
              </button>

              <button
                type="button"
                className="pf-primary-btn"
                onClick={handleShare}
                disabled={busy || !message.trim()}
              >
                <FiShare2 />
                Share Kindness
              </button>

            </div>

            <p
              className="pf-status"
              role="status"
              aria-live="polite"
            >
              {busy ? "Working…" : status}
              {saveError && <span role="alert"> {saveError}</span>}
            </p>

            {saveError && <button type="button" className="pf-secondary-btn" disabled={busy} onClick={retrySave}>Retry saving history</button>}
            <div className="pf-footer">

              <button
                type="button"
                className="pf-skip"
                onClick={handleContinue} disabled={busy}
              >
                Continue to Reflection
                <FiArrowRight />
              </button>

            </div>

          </>

        )}

      </div>
    </dialog>
  );
}