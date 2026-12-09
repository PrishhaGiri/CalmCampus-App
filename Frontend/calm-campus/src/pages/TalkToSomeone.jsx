
import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

import {
  FaPhoneAlt,
  FaWhatsapp,
  FaInstagram,
  FaFacebookMessenger,
} from "react-icons/fa";

import {
  FiCopy,
  FiCheck,
  FiExternalLink,
} from "react-icons/fi";

const platforms = [
  {
    name: "Phone Call",
    description: "Hear a familiar voice.",
    icon: FaPhoneAlt,
    button: "Call Someone",
    theme: "phone",
  },
  {
    name: "WhatsApp",
    description: "Send a message.",
    icon: FaWhatsapp,
    button: "Open WhatsApp",
    url: "https://web.whatsapp.com/",
    theme: "whatsapp",
  },
  {
    name: "Instagram",
    description: "Reconnect with a friend.",
    icon: FaInstagram,
    button: "Open Instagram",
    url: "https://www.instagram.com/direct/inbox/",
    theme: "instagram",
  },
  {
    name: "Messenger",
    description: "Start a conversation.",
    icon: FaFacebookMessenger,
    button: "Open Messenger",
    url: "https://www.messenger.com/",
    theme: "messenger",
  },
];

const conversationStarters = [
  "Hey! It's been a while. How are you doing?",
  "I'm feeling a little lonely today. Are you free to talk?",
  "Would you like to grab a coffee sometime?",
];

function TalkToSomeone() {
  const navigate = useNavigate();
  const location = useLocation();

  const mood = location.state?.mood || "Lonely";

  const [copiedIndex, setCopiedIndex] = useState(null);
  const [copyError, setCopyError] = useState("");

  const [showPhone, setShowPhone] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState("");
  const [phoneError, setPhoneError] = useState("");

  // Open communication platforms

  const handlePlatform = (platform) => {
    if (platform.theme === "phone") {
      setShowPhone(true);
      setPhoneError("");
      return;
    }

    window.open(
      platform.url,
      "_blank",
      "noopener,noreferrer"
    );
  };

  // Open the phone dialer

  const handleCall = (event) => {
    event.preventDefault();

    const number = phoneNumber
      .trim()
      .replace(/[\s()-]/g, "");

    if (!/^\+?\d{7,15}$/.test(number)) {
      setPhoneError("Please enter a valid phone number.");
      return;
    }

    setPhoneError("");
    window.location.href = `tel:${number}`;
  };

  // Copy a conversation starter

  const handleCopy = async (message, index) => {
    try {
      await navigator.clipboard.writeText(message);
      setCopiedIndex(index);
      setCopyError("");
    } catch {
      setCopyError(
        "Unable to copy. You can select and copy the message manually."
      );
    }
  };

  // Navigation

  const handleBack = () => {
  navigate(location.state?.from || "/checkin", {
    state: location.state,
  });
};

  const handleExploreHobbies = () => {
    navigate("/hobbies", {
      state: {
        mood,
        from: "/talk-to-someone",
      },
    });
  };

  const handleFinish = (connected) => {
    navigate("/kindness-ripple", {
      state: {
        mood,
        activities: connected
          ? ["Talked to Someone"]
          : [],
        from: "/talk-to-someone",
      },
    });
  };

  return (
    <main className="cc-talk-page">

      {/* Back button */}

      <button
        type="button"
        className="cc-talk-back"
        onClick={handleBack}
      >
        ← Back
      </button>

      {/* Page heading */}

      <header className="cc-talk-heading">

        <span className="cc-talk-heading-emoji">
          💬
        </span>

        <h1>Let's Connect</h1>

        <p>
          Sometimes, a simple conversation can make a
          difference.
        </p>

      </header>

      <div className="cc-talk-container">

        {/* Communication platforms */}

        <div className="cc-talk-grid">

          {platforms.map((platform) => {
            const Icon = platform.icon;

            return (
              <article
                key={platform.name}
                className={`cc-talk-card ${platform.theme}`}
              >

                <div className="cc-talk-platform-icon">
                  <Icon />
                </div>

                <h2>{platform.name}</h2>

                <p>{platform.description}</p>

                <button
                  type="button"
                  className="cc-talk-platform-btn"
                  onClick={() => handlePlatform(platform)}
                >
                  {platform.button}
                  <FiExternalLink />
                </button>

              </article>
            );
          })}

        </div>

        {/* Optional phone number input */}

        {showPhone && (
          <section className="cc-talk-phone-panel">

            <div className="cc-talk-phone-heading">
              <h3>Who would you like to call?</h3>

              <button
                type="button"
                className="cc-talk-close"
                aria-label="Close phone section"
                onClick={() => setShowPhone(false)}
              >
                ×
              </button>
            </div>

            <form
              className="cc-talk-phone-form"
              onSubmit={handleCall}
            >

              <input
                type="tel"
                aria-label="Phone number"
                placeholder="Enter phone number"
                value={phoneNumber}
                onChange={(event) =>
                  setPhoneNumber(event.target.value)
                }
              />

              <button type="submit">
                <FaPhoneAlt /> Call
              </button>

            </form>

            {phoneError && (
              <p role="alert" className="cc-talk-error">
                {phoneError}
              </p>
            )}

            <p className="cc-talk-phone-note">
              Opens your device's calling application,
              if supported. Your phone number is not saved.
            </p>

          </section>
        )}

        {/* Conversation starters */}

        <section className="cc-talk-starters">

          <h2>Not sure what to say? 💚</h2>

          <p>Start with a simple message.</p>

          <div className="cc-talk-message-list">

            {conversationStarters.map((message, index) => (
              <div
                className="cc-talk-message"
                key={index}
              >

                <span>{message}</span>

                <button
                  type="button"
                  className="cc-talk-copy"
                  onClick={() => handleCopy(message, index)}
                  aria-label={`Copy conversation starter ${index + 1}`}
                >

                  {copiedIndex === index ? (
                    <>
                      <FiCheck /> Copied
                    </>
                  ) : (
                    <>
                      <FiCopy /> Copy
                    </>
                  )}

                </button>

              </div>
            ))}

          </div>

          <span role="status" className="cc-talk-status">
            {copiedIndex !== null
              ? "Message copied to your clipboard."
              : ""}
          </span>

          {copyError && (
            <p role="alert" className="cc-talk-error">
              {copyError}
            </p>
          )}

        </section>

      </div>

      {/* Bottom navigation */}

      <div className="cc-talk-bottom">

        <button
          type="button"
          className="cc-talk-skip"
          onClick={() => handleFinish(false)}
        >
          Continue Without Calling or Chatting
        </button>

        <button
          type="button"
          className="cc-talk-hobbies"
          onClick={handleExploreHobbies}
        >
          Explore Hobbies →
        </button>

        <button
          type="button"
          className="cc-talk-finish"
          onClick={() => handleFinish(true)}
        >
          I Connected →
        </button>

      </div>

    </main>
  );
}

export default TalkToSomeone;
