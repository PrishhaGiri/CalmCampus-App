
import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import MoodCard from "../components/MoodCard";

import { apiRequest } from "../services/api";
import { getSession } from "../services/auth";

const moods = [
  {
    label: "Stressed",
    icon: "😥",
    color: "exam",
  },
  {
    label: "Lonely",
    icon: "♙",
    color: "lonely",
  },
  {
    label: "Sad",
    icon: "😢",
    color: "sad",
  },
  {
    label: "Happy",
    icon: "😊",
    color: "happy",
  },
  {
    label: "Angry",
    icon: "😠",
    color: "angry",
  },
  {
    label: "Not Sure",
    icon: "😕",
    color: "unsure",
  },
];

const moodRoutes = {
  Stressed: "/stress-relief",
  Lonely: "/lonely",
  Sad: "/sad",
  Happy: "/happy",
  Angry: "/angry",
  "Not Sure": "/hobbies",
};

function EmotionCheckIn() {
  const [selectedMood, setSelectedMood] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const submittingRef = useRef(false);
  const navigate = useNavigate();

  const handleContinue = async () => {
    if (
      !selectedMood ||
      saving ||
      submittingRef.current
    ) {
      return;
    }

    submittingRef.current = true;
    setError("");
    setSaving(true);

    try {
      const session = getSession();

      let checkInId = null;
      let checkInAt = new Date().toISOString();

      if (session?.mode === "user") {
        if (!session.token) {
          throw new Error("Please log in again.");
        }

        // apiRequest automatically attaches the JWT
        const response = await apiRequest("/api/moods", {
          method: "POST",
          body: JSON.stringify({
            mood: selectedMood,
          }),
        });

        checkInId = response.mood?.id || null;

        checkInAt =
          response.mood?.createdAt || checkInAt;
      } else if (session?.mode !== "guest") {
        navigate("/login", { replace: true });
        return;
      }

      // Start the wellness journey
      navigate(moodRoutes[selectedMood], {
        state: {
          mood: selectedMood,
          checkInId,
          checkInAt,
          activities: [],
          from: "/checkin",
        },
      });
    } catch (err) {
      setError(
        err.message ||
          "Unable to save your mood. Please try again."
      );
    } finally {
      submittingRef.current = false;
      setSaving(false);
    }
  };

  return (
    <main className="checkin-page">
      {/* Decorative background */}
      <div className="checkin-blob blob-top" />
      <div className="checkin-blob blob-bottom" />

      <section className="checkin-container">
        <div className="checkin-heading">
          <div className="heading-rays">
            <span />
            <span />
            <span />
          </div>

          <h1>How are you feeling today?</h1>

          <div className="heading-underline" />
        </div>

        <div className="mood-grid">
          {moods.map((mood) => (
            <MoodCard
              key={mood.label}
              icon={mood.icon}
              label={mood.label}
              color={mood.color}
              selected={selectedMood === mood.label}
              onClick={() => {
                if (submittingRef.current) return;

                setSelectedMood(mood.label);
                setError("");
              }}
            />
          ))}
        </div>

        {error && (
          <p className="auth-error" role="alert">
            {error}
          </p>
        )}

        <button
          type="button"
          className="checkin-continue-btn"
          disabled={!selectedMood || saving}
          onClick={handleContinue}
        >
          {saving ? "Saving..." : "Continue"}

          {!saving && (
            <span aria-hidden="true"> →</span>
          )}
        </button>
      </section>
    </main>
  );
}

export default EmotionCheckIn;




