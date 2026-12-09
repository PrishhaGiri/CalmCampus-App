import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import {
  FiArrowLeft,
  FiArrowRight,
  FiHeart,
  FiSmile,
  FiFeather,
  FiCalendar,
  FiTrash2,
  FiCheck,
  FiCheckCircle,
  FiLock,
  FiEdit3,
} from "react-icons/fi";

import gratitudeImage from "../assets/GratitudeJournal.jpg";

const MAX_CHARACTERS = 2000;

export default function GratitudeJournal() {
  const navigate = useNavigate();
  const location = useLocation();

  const mood = location.state?.mood || "Happy";
  const previousActivities = location.state?.activities || [];
  const previousPage = location.state?.from || "/happy";

  const [entry, setEntry] = useState("");
  const [completed, setCompleted] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const hasText = entry.trim().length > 0;

  const today = new Date().toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  const getNavigationState = () => ({
    mood,
    from: "/gratitude-journal",
    activities: completed
      ? [...new Set([...previousActivities, "Gratitude Journal"])]
      : previousActivities,
  });

  const handleClear = () => {
    if (
      hasText &&
      window.confirm("Are you sure you want to clear your writing?")
    ) {
      setEntry("");
    }
  };

  const handleComplete = () => {
    if (!hasText) return;

    setEntry("");
    setCompleted(true);
    setShowSuccess(true);
  };

  const handleWriteAgain = () => {
    setEntry("");
    setShowSuccess(false);
  };

  const confirmLeaving = () => {
    return (
      !hasText ||
      window.confirm(
        "Leave this page? Your unfinished writing will be lost."
      )
    );
  };

  const handleBack = () => {
    if (confirmLeaving()) {
      navigate(previousPage, {
        state: {
          mood,
          activities: getNavigationState().activities,
        },
      });
    }
  };

  const handleExplore = () => {
    if (confirmLeaving()) {
      navigate("/hobbies", {
        state: getNavigationState(),
      });
    }
  };

  const handleFinish = () => {
    if (confirmLeaving()) {
      navigate("/kindness-ripple", {
        state: getNavigationState(),
      });
    }
  };

  return (
    <main className="cc-gratitude-page">

      {/* Back Button */}

      <button
        type="button"
        className="cc-gratitude-back"
        onClick={handleBack}
      >
        <FiArrowLeft />
        Back
      </button>

      {/* Page Heading */}

      <header className="cc-gratitude-heading">
        <h1>
          Gratitude Journal <FiHeart />
        </h1>

        <p>
          Take a moment to reflect on the good things in your life.
        </p>
      </header>

      {/* Main Content */}

      <section className="cc-gratitude-container">

        {/* Left Side — Gratitude Benefits */}

        <aside className="cc-gratitude-benefits">

          <div className="cc-gratitude-image">
            <img
              src={gratitudeImage}
              alt="A peaceful gratitude journaling space"
            />
          </div>

          <div className="cc-gratitude-benefits-content">

            <h2>Why Practice Gratitude?</h2>

            <div className="cc-gratitude-benefit">
              <div className="cc-gratitude-benefit-icon">
                <FiSmile />
              </div>

              <p>Can boost your mood</p>
            </div>

            <div className="cc-gratitude-benefit">
              <div className="cc-gratitude-benefit-icon">
                <FiFeather />
              </div>

              <p>May help reduce stress</p>
            </div>

            <div className="cc-gratitude-benefit">
              <div className="cc-gratitude-benefit-icon">
                <FiHeart />
              </div>

              <p>
                Helps you notice the positives in everyday life
              </p>
            </div>

          </div>
        </aside>

        {/* Right Side — Journal */}

        <section className="cc-gratitude-journal">

          <div className="cc-gratitude-date">
            <FiCalendar />
            Today, {today}
          </div>

          {!showSuccess ? (
            <>
              <div className="cc-gratitude-intro">
                <h2>What are you grateful for today?</h2>

                <p>
                  You can write about anything — a person, a moment,
                  an achievement, or a simple joy.
                </p>
              </div>

              {/* Writing Area */}

              <div className="cc-gratitude-writing-box">

                <textarea
                  value={entry}
                  onChange={(event) => setEntry(event.target.value)}
                  maxLength={MAX_CHARACTERS}
                  placeholder="Start writing here..."
                  aria-label="Your gratitude journal entry"
                />

                <span className="cc-gratitude-counter">
                  {entry.length.toLocaleString()} / 2,000
                </span>

              </div>

              {/* Journal Actions */}

              <div className="cc-gratitude-actions">

                <button
                  type="button"
                  className="cc-gratitude-clear"
                  onClick={handleClear}
                  disabled={!hasText}
                >
                  <FiTrash2 />
                  Clear
                </button>

                <button
                  type="button"
                  className="cc-gratitude-save"
                  onClick={handleComplete}
                  disabled={!hasText}
                >
                  <FiCheck />
                  Complete Entry
                </button>

              </div>
            </>
          ) : (

            /* Completion Message */

            <div
              className="cc-gratitude-success"
              role="status"
            >
              <div className="cc-gratitude-success-icon">
                <FiCheckCircle />
              </div>

              <h2>Hold onto these little moments! 🌻</h2>

              <p>
                You took a moment to appreciate the good things
                in your life today.
              </p>

              <p>
                Even the smallest moments are worth celebrating.
              </p>

              <span className="cc-gratitude-completed-label">
                <FiCheck />
                Activity Completed
              </span>

              <button
                type="button"
                className="cc-gratitude-write-again"
                onClick={handleWriteAgain}
              >
                <FiEdit3 />
                Write Again
              </button>

            </div>
          )}

        </section>

      </section>

      {/* Privacy Message */}

      <p className="cc-gratitude-privacy">
        <FiLock />
        Your thoughts are private. Your writing is not saved or stored.
      </p>

      {/* Bottom Navigation */}

      <div className="cc-gratitude-bottom">

        <button
          type="button"
          className="cc-gratitude-explore"
          onClick={handleExplore}
        >
          Explore Hobbies
          <FiArrowRight />
        </button>

        <button
          type="button"
          className="cc-gratitude-finish"
          onClick={handleFinish}
        >
          Finish &amp; Reflect
          <FiArrowRight />
        </button>

      </div>

    </main>
  );
}