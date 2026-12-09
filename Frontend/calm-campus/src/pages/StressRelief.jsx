import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import useActivityTracking from "../hooks/useActivityTracking";

// Breathing pattern
const PHASES = [
  { label: "Breathe In", duration: 4 },
  { label: "Hold", duration: 4 },
  { label: "Breathe Out", duration: 6 },
];

const TOTAL_CYCLES = 5;

const CYCLE_SECONDS = PHASES.reduce(
  (total, phase) => total + phase.duration,
  0
);

function StressRelief() {
  const navigate = useNavigate();
  const location = useLocation();

  const mood = location.state?.mood || null;
  const { completeActivity, getActivityState, saving, error } = useActivityTracking(location.state || {});

  // ========================================
  // BREATHING EXERCISE STATE
  // ========================================

  const [breathingStatus, setBreathingStatus] = useState("idle");
  const [phaseIndex, setPhaseIndex] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(4);
  const [completedCycles, setCompletedCycles] = useState(0);
  const [breathingFinished, setBreathingFinished] = useState(false);

  const timerRef = useRef(null);

  const breathingRef = useRef({
    phaseIndex: 0,
    secondsLeft: 4,
    cycles: 0,
  });

  // ========================================
  // GUIDED MEDITATION AUDIO STATE
  // ========================================

  const audioRef = useRef(null);
  const [meditationFinished, setMeditationFinished] = useState(false);
  const [audioError, setAudioError] = useState(false);

  // ========================================
  // BREATHING TIMER
  // ========================================

  const clearTimer = () => {
    if (timerRef.current !== null) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, []);

  // Start breathing exercise

  const startBreathing = () => {
    if (saving || error) return;
    clearTimer();

    breathingRef.current = {
      phaseIndex: 0,
      secondsLeft: 4,
      cycles: 0,
    };

    setPhaseIndex(0);
    setSecondsLeft(4);
    setCompletedCycles(0);
    setBreathingFinished(false);
    setBreathingStatus("running");
  };

  // Pause breathing exercise

  const pauseBreathing = () => {
    clearTimer();
    setBreathingStatus("paused");
  };

  // Resume breathing exercise

  const resumeBreathing = () => {
    setBreathingStatus("running");
  };

  // Control breathing using the circle

  const handleCircleClick = () => {
    if (breathingStatus === "running") {
      pauseBreathing();
    } else if (breathingStatus === "paused") {
      resumeBreathing();
    } else {
      startBreathing();
    }
  };

  // Automatic breathing timer

  useEffect(() => {
    if (breathingStatus !== "running") return;

    timerRef.current = setInterval(() => {
      const current = breathingRef.current;

      if (current.secondsLeft > 1) {
        current.secondsLeft -= 1;
        setSecondsLeft(current.secondsLeft);
        return;
      }

      // Complete one breathing cycle

      if (current.phaseIndex === PHASES.length - 1) {
        current.cycles += 1;
        setCompletedCycles(current.cycles);

        if (current.cycles >= TOTAL_CYCLES) {
          clearInterval(timerRef.current);
          timerRef.current = null;

          setBreathingFinished(true);
          setBreathingStatus("finished");
          setSecondsLeft(0);
          return;
        }
      }

      // Move to the next breathing phase

      current.phaseIndex =
        (current.phaseIndex + 1) % PHASES.length;

      current.secondsLeft =
        PHASES[current.phaseIndex].duration;

      setPhaseIndex(current.phaseIndex);
      setSecondsLeft(current.secondsLeft);
    }, 1000);

    return () => {
      clearInterval(timerRef.current);
      timerRef.current = null;
    };
  }, [breathingStatus]);

  // ========================================
  // MEDITATION AUDIO FUNCTIONS
  // ========================================

  const handleMeditationEnded = () => {
    setMeditationFinished(true);
  };

  const handleMeditationReplay = () => {
    if (saving || error) return;
    const audio = audioRef.current;

    if (!audio) return;

    audio.currentTime = 0;
    setMeditationFinished(false);

    audio.play().catch(() => {
      // User can press Play manually.
    });
  };

  // ========================================
  // NAVIGATION
  // ========================================

  useEffect(() => {
    if (breathingFinished) completeActivity("Deep Breathing Exercise", TOTAL_CYCLES * CYCLE_SECONDS);
  }, [breathingFinished]);
  useEffect(() => {
    if (meditationFinished) completeActivity("Guided Meditation");
  }, [meditationFinished]);

  const go = async (route, back = false) => {
    if (saving) return;
    if (breathingFinished && !(await completeActivity("Deep Breathing Exercise", TOTAL_CYCLES * CYCLE_SECONDS))) return;
    if (meditationFinished && !(await completeActivity("Guided Meditation"))) return;
    audioRef.current?.pause();
    navigate(route, { state: getActivityState({ mood, ...(back ? {} : { from: "/stress-relief" }) }) });
  };
  const handleBack = () => go(location.state?.from || "/checkin", true);
  const handleExploreHobbies = () => go("/hobbies");
  const handleFinish = () => go("/kindness-ripple");

  // ========================================
  // BREATHING ANIMATION CALCULATIONS
  // ========================================

  const currentPhase = PHASES[phaseIndex];

  const phaseProgress =
    breathingStatus === "finished"
      ? 1
      : (currentPhase.duration - secondsLeft) /
        currentPhase.duration;

  const completedPhaseSeconds = PHASES.reduce(
    (total, phase, index) =>
      total + (index < phaseIndex ? phase.duration : 0),
    0
  );

  const elapsedSeconds =
    completedCycles * CYCLE_SECONDS +
    completedPhaseSeconds +
    (currentPhase.duration - secondsLeft);

  const progress =
    breathingStatus === "finished"
      ? 100
      : Math.min(
          100,
          Math.max(
            0,
            (elapsedSeconds /
              (TOTAL_CYCLES * CYCLE_SECONDS)) *
              100
          )
        );

  const circleScale =
    breathingStatus === "idle" ||
    breathingStatus === "finished"
      ? 0.9
      : phaseIndex === 0
      ? 0.84 + phaseProgress * 0.16
      : phaseIndex === 1
      ? 1
      : 1 - phaseProgress * 0.16;

  // ========================================
  // PAGE UI
  // ========================================

  return (
    <main className="cc-calm-page">

      {/* BACK BUTTON */}

      <button
        type="button"
        className="cc-calm-back"
        onClick={handleBack}
      >
        ← Back
      </button>

      <div className="cc-calm-container">

        {/* PAGE HEADING */}

        <header className="cc-calm-heading">
          <span className="cc-calm-heading-flower">
            🪷
          </span>

          <h1>Find Your Calm</h1>

          <p>
            Take a mindful break. Breathe, relax,
            and recharge.
          </p>
        </header>

        {/* =====================================
            TWO-CARD SIDE-BY-SIDE LAYOUT
        ===================================== */}

        <div className="cc-calm-grid">

          {/* =====================================
              LEFT CARD: BREATHING EXERCISE
          ===================================== */}

          <section className="cc-calm-card">

            {/* BREATHING CARD HEADING */}

            <div className="cc-calm-card-heading">

              <span className="cc-calm-card-icon">
                🌬️
              </span>

              <div>
                <h2>Breathing Exercise</h2>

                <p>
                  Follow the circle and focus
                  on your breath.
                </p>
              </div>

            </div>

            {/* BREATHING WORKSPACE */}

            <div className="cc-breathing-workspace">

              {/* LEFT SIDE: BREATHING CIRCLE */}

              <div className="cc-breathing-left">

                <div
                  className="cc-breathing-ring"
                  style={{
                    "--progress": `${progress}%`,
                  }}
                >

                  <button
                    type="button"
                    className="cc-breathing-circle"
                    onClick={handleCircleClick}
                    style={{
                      transform: `scale(${circleScale})`,
                    }}
                    aria-label={
                      breathingStatus === "running"
                        ? "Pause breathing exercise"
                        : breathingStatus === "paused"
                        ? "Resume breathing exercise"
                        : "Start breathing exercise"
                    }
                  >

                    <strong>
                      {breathingStatus === "idle"
                        ? "Tap to Begin"
                        : breathingStatus === "paused"
                        ? "Paused"
                        : breathingStatus === "finished"
                        ? "Well Done!"
                        : currentPhase.label}
                    </strong>

                    <span>
                      {breathingStatus === "running" ||
                      breathingStatus === "paused"
                        ? `${secondsLeft}s`
                        : breathingStatus === "finished"
                        ? "✓"
                        : "4 · 4 · 6"}
                    </span>

                  </button>

                </div>

                {/* BREATHING CYCLE COUNTER */}

                <p className="cc-breath-cycle">
                  {breathingStatus === "finished"
                    ? "Session completed!"
                    : `Cycle ${Math.min(
                        completedCycles + 1,
                        TOTAL_CYCLES
                      )} of ${TOTAL_CYCLES}`}
                </p>

                {/* CYCLE PROGRESS DOTS */}

                <div className="cc-breath-dots">

                  {Array.from(
                    { length: TOTAL_CYCLES },
                    (_, index) => (
                      <span
                        key={index}
                        className={
                          index < completedCycles
                            ? "completed"
                            : ""
                        }
                      />
                    )
                  )}

                </div>

              </div>

              {/* RIGHT SIDE: BREATHING PHASES */}

              <div className="cc-breathing-right">

                <div className="cc-breath-phases">

                  {PHASES.map((phase, index) => (
                    <div
                      key={phase.label}
                      className={`cc-breath-phase ${
                        phaseIndex === index &&
                        breathingStatus === "running"
                          ? "active"
                          : ""
                      }`}
                    >

                      <span className="cc-phase-dot" />

                      <span>{phase.label}</span>

                      <strong>
                        {phase.duration}s
                      </strong>

                    </div>
                  ))}

                </div>

                {/* BREATHING INSTRUCTIONS */}

                <p className="cc-breath-hint">

                  {breathingStatus === "idle" &&
                    "Tap the circle to begin breathing."}

                  {breathingStatus === "running" &&
                    "Tap the circle to pause whenever you need."}

                  {breathingStatus === "paused" &&
                    "Take your time. Tap the circle to resume."}

                  {breathingStatus === "finished" &&
                    "Wonderful! Tap the circle to practice again."}

                </p>

              </div>

            </div>

          </section>

          {/* END OF BREATHING CARD */}


          {/* =====================================
              RIGHT CARD: GUIDED MEDITATION AUDIO
          ===================================== */}

          <section className="cc-calm-card">

            {/* MEDITATION CARD HEADING */}

            <div className="cc-calm-card-heading">

              <span className="cc-calm-card-icon">
                🧘
              </span>

              <div>

                <h2>Guided Meditation Audio</h2>

                <p>
                  Listen, relax, and take a mindful break.
                </p>

              </div>

            </div>

            {/* ORIGINAL MEDITATION ILLUSTRATION */}

            <div className="cc-meditation-illustration">

              <div className="cc-meditation-sun" />

              <div className="cc-meditation-hill hill-one" />

              <div className="cc-meditation-hill hill-two" />

              <span className="cc-meditation-emoji">
                🧘‍♀️
              </span>

            </div>

            {/* SIMPLIFIED AUDIO PLAYER */}

            <div className="cc-meditation-content">

              <audio
                ref={audioRef}
                controls
                preload="metadata"
                className="cc-meditation-audio-player"
                onEnded={handleMeditationEnded}
                onError={() => setAudioError(true)}
                onLoadedMetadata={() => setAudioError(false)}
                aria-label="Guided meditation audio"
              >

                <source
                  src="/audio/guided-meditation.mp3"
                  type="audio/mpeg"
                />

                Your browser does not support audio playback.

              </audio>

              {audioError && (
                <p
                  role="alert"
                  className="cc-audio-error"
                >
                  Audio could not be loaded.
                  Please try again.
                </p>
              )}

              <p className="cc-meditation-audio-hint">
                Press Play to begin. You can pause
                whenever you need.
              </p>

              {/* MEDITATION COMPLETION MESSAGE */}

              {meditationFinished && (

                <div className="cc-meditation-completed">

                  <h3>Beautifully Done! 🌸</h3>

                  <p>
                    You took a moment to care for yourself.
                  </p>

                  <button
                    type="button"
                    className="cc-meditation-start"
                    onClick={handleMeditationReplay}
                  >
                    Practice Again ↻
                  </button>

                </div>

              )}

            </div>

          </section>

          {/* END OF MEDITATION CARD */}

        </div>

        {/* =====================================
            BOTTOM NAVIGATION
        ===================================== */}

        {error && <p className="auth-error" role="alert">{error}</p>}
        <div className="cc-calm-bottom">

          <button
            type="button"
            className="cc-calm-hobbies"
            onClick={handleExploreHobbies}
            disabled={saving}
          >
            Explore Hobbies →
          </button>

          <button
            type="button"
            className="cc-calm-reflect"
            onClick={handleFinish}
            disabled={saving}
          >
            {saving ? "Saving..." : "Continue →"}
          </button>

        </div>

      </div>

    </main>
  );
}

export default StressRelief;




