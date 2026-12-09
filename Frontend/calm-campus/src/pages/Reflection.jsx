
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import {
  FiArrowRight,
  FiArrowLeft,
  FiCheckCircle,
} from "react-icons/fi";

import "./Reflection.css";

const feelings = [
  { id: "worse", icon: "😔", label: "Worse" },
  { id: "same", icon: "😐", label: "About the Same" },
  { id: "better", icon: "🙂", label: "Better" },
  { id: "much-better", icon: "😊", label: "Much Better" },
];

function Reflection() {
  const navigate = useNavigate();
  const location = useLocation();

  const mood = location.state?.mood || "";
  const activities = location.state?.activities || [];

  const [feeling, setFeeling] = useState("");

  const handleFinish = () => {
    navigate("/profile", {
      replace: true,
      state: {
        ...location.state,
        mood,
        activities,
        feeling: feeling || null,
        sessionCompleted: true,
        completedAt: new Date().toISOString(),
      },
    });
  };

  return (
    <main className="cc-reflect-final-page">

      <div className="cc-reflect-final-container">

        {/* Back Button */}

        <button
          type="button"
          className="cc-reflect-final-back"
          onClick={() => navigate("/kindness-ripple", {
            state: location.state,
          })}
        >
          <FiArrowLeft />
          Back
        </button>

        <section className="cc-reflect-final-card">

          {/* Heart Illustration */}

          <div
            className="cc-reflect-final-illustration"
            aria-hidden="true"
          >
            <svg viewBox="0 0 280 170">

              <circle
                cx="140"
                cy="85"
                r="73"
                fill="#dcefe3"
                stroke="#b9dbca"
              />

              <circle
                cx="140"
                cy="85"
                r="55"
                fill="#d1e9dc"
                stroke="#b9dbca"
              />

              <circle
                cx="140"
                cy="85"
                r="39"
                fill="#c0dfd0"
                stroke="#b0d5c3"
              />

              <g className="cc-reflect-final-heart">

                <circle
                  cx="140"
                  cy="85"
                  r="32"
                  fill="#008578"
                />

                <path
                  d="M140 102 C96 74 123 55 140 75 C157 55 184 74 140 102"
                  fill="#ffffff"
                />

              </g>

              <g
                stroke="#80b79f"
                strokeWidth="2.5"
                strokeLinecap="round"
              >
                <path d="M43 40 h9 M47.5 35.5 v9" />
                <path d="M99 12 h9 M103.5 7.5 v9" />
                <path d="M228 45 h9 M232.5 40.5 v9" />
                <path d="M33 120 h9 M37.5 115.5 v9" />
                <path d="M246 114 h9 M250.5 109.5 v9" />
                <path d="M191 155 h9 M195.5 150.5 v9" />
              </g>

            </svg>
          </div>

          {/* Celebration Message */}

          <span className="cc-reflect-final-eyebrow">
            A MOMENT WORTH CELEBRATING
          </span>

          <h1>You showed up for yourself today.</h1>

          <p className="cc-reflect-final-message">
            And that is something to be proud of.
            No matter how you feel right now,
            taking a moment for yourself matters.
          </p>

          <div className="cc-reflect-final-divider" />

          {/* Optional Reflection */}

          <section
            className="cc-reflect-final-question"
            aria-labelledby="final-reflection-question"
          >

            <h2 id="final-reflection-question">
              How do you feel compared to when you started?
            </h2>

            <div className="cc-reflect-final-feelings">

              {feelings.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={`cc-reflect-final-feeling ${
                    feeling === item.id
                      ? "cc-reflect-final-selected"
                      : ""
                  }`}
                  aria-pressed={feeling === item.id}
                  onClick={() =>
                    setFeeling(
                      feeling === item.id ? "" : item.id
                    )
                  }
                >
                  <span
                    className="cc-reflect-final-emoji"
                    aria-hidden="true"
                  >
                    {item.icon}
                  </span>

                  <span>{item.label}</span>

                </button>
              ))}

            </div>

            <p
              className="cc-reflect-final-reassurance"
              aria-live="polite"
            >
              {feeling
                ? "Thank you for checking in with yourself."
                : "Optional · Every feeling is valid."}
            </p>

          </section>

          <div className="cc-reflect-final-divider" />

          {/* Completion Status */}

          <div className="cc-reflect-final-status">
            <FiCheckCircle />
            <span>Wellness session completed</span>
          </div>

          {/* Navigate to Profile */}

          <button
            type="button"
            className="cc-reflect-final-finish"
            onClick={handleFinish}
          >
            View My Journey
            <FiArrowRight />
          </button>

          <p className="cc-reflect-final-footer">
            Keep growing, at your own pace. 🌱
          </p>

        </section>

      </div>

    </main>
  );
}

export default Reflection;


