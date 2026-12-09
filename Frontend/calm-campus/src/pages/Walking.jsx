
import { useEffect, useRef, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

import {
  FiPlay,
  FiPause,
  FiRefreshCw,
} from "react-icons/fi";

import walkingImage from "../assets/walk-sunset.jpg";

const durations = [5, 10, 15];

function formatTime(seconds) {
  const minutes = Math.floor(seconds / 60);
  const secs = seconds % 60;

  return `${String(minutes).padStart(2, "0")}:${String(
    secs
  ).padStart(2, "0")}`;
}

function Walking() {
  const navigate = useNavigate();
  const location = useLocation();

  const mood = location.state?.mood || "Lonely";

  const [duration, setDuration] = useState(10);
  const [remaining, setRemaining] = useState(600);
  const [status, setStatus] = useState("idle");

  const endTimeRef = useRef(null);

  // Countdown timer

  useEffect(() => {
    if (status !== "running") return;

    const updateTimer = () => {
      if (endTimeRef.current === null) return;

      const secondsLeft = Math.max(
        0,
        Math.ceil(
          (endTimeRef.current - Date.now()) / 1000
        )
      );

      setRemaining(secondsLeft);

      if (secondsLeft === 0) {
        endTimeRef.current = null;
        setStatus("finished");
      }
    };

    updateTimer();

    const interval = setInterval(updateTimer, 250);

    return () => clearInterval(interval);
  }, [status]);

  // Choose walking duration

  const handleDuration = (minutes) => {
    if (status !== "idle") return;

    setDuration(minutes);
    setRemaining(minutes * 60);
  };

  // Start or resume walking

  const handleStart = () => {
    if (remaining <= 0) return;

    endTimeRef.current =
      Date.now() + remaining * 1000;

    setStatus("running");
  };

  // Pause timer

  const handlePause = () => {
    if (
      status !== "running" ||
      endTimeRef.current === null
    ) return;

    const secondsLeft = Math.max(
      0,
      Math.ceil(
        (endTimeRef.current - Date.now()) / 1000
      )
    );

    setRemaining(secondsLeft);
    endTimeRef.current = null;

    setStatus(
      secondsLeft === 0 ? "finished" : "paused"
    );
  };

  // Reset timer

  const handleReset = () => {
    endTimeRef.current = null;
    setRemaining(duration * 60);
    setStatus("idle");
  };

  // Activity tracking

  const getActivityState = () => {
    let secondsLeft = remaining;

    if (
      status === "running" &&
      endTimeRef.current !== null
    ) {
      secondsLeft = Math.max(
        0,
        Math.ceil(
          (endTimeRef.current - Date.now()) / 1000
        )
      );
    }

    const walkingSeconds =
      duration * 60 - secondsLeft;

    const activities = [
      ...new Set([
        ...(location.state?.activities || []),
        ...(walkingSeconds > 0
          ? ["Go for a Walk"]
          : []),
      ]),
    ];

    return {
      mood,
      activities,
      walkingDurationSeconds: walkingSeconds,
      from: "/walking",
    };
  };

  // Back navigation

  const handleBack = () => {
  if (status === "running" || status === "paused") {
    const leave = window.confirm(
      "Leave this walking session?"
    );

    if (!leave) return;
  }

  const previousPage = location.state?.from || "/lonely";

  navigate(previousPage, {
    state: {
      ...location.state,
      mood,
      activities: location.state?.activities || [],
    },
  });
};

  const statusText = {
    idle: "Ready when you are",
    running: "Enjoy your walk",
    paused: "Walk paused",
    finished: "Walk completed! 💚",
  };

  return (
    <main className="cc-nature-walk">

      {/* Back button */}

      <button
        type="button"
        className="cc-nature-walk-back"
        onClick={handleBack}
      >
        ← Back
      </button>

      {/* Page heading */}

      <header className="cc-nature-walk-heading">

        <h1>Take a Little Walk</h1>

        <p>
          Give yourself a moment away from everything.
        </p>

      </header>

      {/* Main content */}

      <div className="cc-nature-walk-content">

        {/* Horizontal sunset photograph */}

        <div className="cc-nature-walk-banner">

          <img
            src={walkingImage}
            alt="A person enjoying a golden mountain sunset"
          />

        </div>

        {/* Walking session card */}

        <section className="cc-nature-walk-card">

          <div className="cc-nature-walk-session">

            {/* Duration selection */}

            <div className="cc-nature-walk-settings">

              <h2>Walking session</h2>

              <p>Choose your walking time</p>

              <div
                className="cc-nature-walk-durations"
                role="group"
                aria-label="Walking duration"
              >

                {durations.map((minutes) => (

                  <button
                    key={minutes}
                    type="button"
                    disabled={status !== "idle"}
                    aria-pressed={duration === minutes}
                    className={`cc-nature-walk-duration ${
                      duration === minutes
                        ? "active"
                        : ""
                    }`}
                    onClick={() =>
                      handleDuration(minutes)
                    }
                  >
                    {minutes} min
                  </button>

                ))}

              </div>

            </div>

            {/* Countdown timer */}

            <div className="cc-nature-walk-timer">

              <span
                className="cc-nature-walk-time"
                role="timer"
              >
                {formatTime(remaining)}
              </span>

              <span
                className="cc-nature-walk-status"
                role="status"
              >
                {statusText[status]}
              </span>

            </div>

          </div>

          {/* Timer control buttons */}

          <div className="cc-nature-walk-controls">

            {(status === "idle" ||
              status === "paused") && (

              <button
                type="button"
                className="cc-nature-walk-start"
                onClick={handleStart}
              >
                <FiPlay />

                {status === "paused"
                  ? "Resume"
                  : "Start Walking"}

              </button>

            )}

            {status === "running" && (

              <button
                type="button"
                className="cc-nature-walk-start"
                onClick={handlePause}
              >
                <FiPause /> Pause
              </button>

            )}

            {status !== "idle" && (

              <button
                type="button"
                className="cc-nature-walk-reset"
                onClick={handleReset}
              >
                <FiRefreshCw /> Reset
              </button>

            )}

          </div>

        </section>

        {/* Small walking reminder */}

        <p className="cc-nature-walk-note">

          {status === "finished"
            ? "Well done! You took some time for yourself."
            : "Walk somewhere safe and comfortable, at your own pace."}

        </p>

      </div>

      {/* Bottom navigation */}

      <div className="cc-nature-walk-bottom">

        <button
          type="button"
          className="cc-nature-walk-hobbies"
          onClick={() =>
            navigate("/hobbies", {
              state: getActivityState(),
            })
          }
        >
          Explore Hobbies →
        </button>

        <button
          type="button"
          className="cc-nature-walk-finish"
          onClick={() =>
            navigate("/kindness-ripple", {
              state: getActivityState(),
            })
          }
        >
          Finish & Reflect →
        </button>

      </div>

    </main>
  );
}

export default Walking;


