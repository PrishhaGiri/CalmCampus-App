
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  FiArrowLeft,
  FiBookOpen,
  FiTrash2,
  FiFeather,
  FiCheckCircle,
  FiRefreshCw,
  FiLock,
} from "react-icons/fi";

import journalImage from "../assets/venting-journal.jpg";

const MAX_CHARACTERS = 2000;

export default function VentingJournal() {
  const navigate = useNavigate();
  const location = useLocation();

  const mood = location.state?.mood || "Sad";
  const previousPage = location.state?.from || "/sad";
  const previousActivities = location.state?.activities || [];

  const [entry, setEntry] = useState("");
  const [released, setReleased] = useState(false);
  const [completed, setCompleted] = useState(false);

  const hasText = entry.trim().length > 0;

  const getNavigationState = () => ({
    mood,
    from: "/venting-journal",
    activities: completed
      ? [...new Set([...previousActivities, "Venting Journal"])]
      : previousActivities,
  });

  const handleClear = () => {
    if (!hasText) return;

    if (
      window.confirm(
        "Clear your writing? This cannot be undone."
      )
    ) {
      setEntry("");
    }
  };

  const handleRelease = () => {
    if (!hasText) return;

    setEntry("");
    setCompleted(true);
    setReleased(true);
  };

  const handleWriteAgain = () => {
    setEntry("");
    setReleased(false);
  };

  const confirmLeaving = () => {
    if (!hasText) return true;

    return window.confirm(
      "Leave this page? Your unfinished writing will be lost."
    );
  };

  const handleBack = () => {
    if (!confirmLeaving()) return;

    navigate(previousPage, {
      state: {
        mood,
        activities: getNavigationState().activities,
      },
    });
  };

  const handleExplore = () => {
    if (!confirmLeaving()) return;

    navigate("/hobbies", {
      state: getNavigationState(),
    });
  };

  const handleFinish = () => {
    if (!confirmLeaving()) return;

    navigate("/kindness-ripple", {
      state: getNavigationState(),
    });
  };

  return (
    <main className="cc-journal-page">
      <button
        type="button"
        className="cc-journal-back"
        onClick={handleBack}
      >
        <FiArrowLeft />
        Back
      </button>

      <header className="cc-journal-heading">
        <h1>
          <FiBookOpen />
          Venting Journal
        </h1>

        <p>
          A private space to let your thoughts and feelings
          flow freely.
        </p>
      </header>

      <section className="cc-journal-panel cc-journal-panel-wide">
        <div className="cc-journal-top">
          <div className="cc-journal-photo-small">
            <img
              src={journalImage}
              alt="A cozy notebook and warm drink"
            />
          </div>

          <div className="cc-journal-intro">
            <h2>Let your thoughts flow.</h2>
            <p>
              Whatever you're feeling, this space is yours.
              Write as much or as little as you'd like.
            </p>
          </div>
        </div>

        {!released ? (
          <>
            <div className="cc-journal-writing-box cc-journal-writing-large">
              <textarea
                value={entry}
                onChange={(event) =>
                  setEntry(event.target.value)
                }
                maxLength={MAX_CHARACTERS}
                placeholder="Write whatever is on your mind..."
                aria-label="Your private journal entry"
              />

              <span className="cc-journal-counter">
                {entry.length} / {MAX_CHARACTERS}
              </span>
            </div>

            <div className="cc-journal-actions">
              <button
                type="button"
                className="cc-journal-clear"
                onClick={handleClear}
                disabled={!hasText}
              >
                <FiTrash2 />
                Clear
              </button>

              <button
                type="button"
                className="cc-journal-release"
                onClick={handleRelease}
                disabled={!hasText}
              >
                <FiFeather />
                Let It Go ✨
              </button>
            </div>
          </>
        ) : (
          <div className="cc-journal-released">
            <FiCheckCircle className="cc-journal-success-icon" />

            <h2>You've given yourself a moment.</h2>

            <p>
              Thank you for expressing how you feel.
              You don't have to carry everything at once.
            </p>

            <p className="cc-journal-released-note">
              Your writing has been cleared and was not saved.
            </p>

            <button
              type="button"
              className="cc-journal-write-again"
              onClick={handleWriteAgain}
            >
              <FiRefreshCw />
              Write Again
            </button>
          </div>
        )}
      </section>

      <p className="cc-journal-privacy">
        <FiLock />
        Your writing stays on this page and is never saved.
      </p>

      <div className="cc-journal-bottom">
        <button
          type="button"
          className="cc-journal-explore"
          onClick={handleExplore}
        >
          Explore Hobbies →
        </button>

        <button
          type="button"
          className="cc-journal-finish"
          onClick={handleFinish}
        >
          Finish &amp; Reflect →
        </button>
      </div>
    </main>
  );
}
