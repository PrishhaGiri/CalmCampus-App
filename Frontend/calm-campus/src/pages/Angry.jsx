
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import {
  FiArrowLeft,
  FiArrowRight,
  FiHeart,
  FiCheckCircle,
  FiShield,
  FiWind,
  FiSun,
  FiEdit3,
} from "react-icons/fi";

// Activity Images

import angryImage from "../assets/angry-reset.jpg";
import breathingImage from "../assets/breathing.jpg";
import walkingImage from "../assets/walking.jpg";
import journalImage from "../assets/venting-journal.jpg";

// Angry Activities

const angryActivities = [
  {
    title: "Breathe & Reset",
    description: "Slow down with guided breathing.",
    image: breathingImage,
    button: "Start Breathing",
    icon: FiWind,
    route: "/stress-relief",
    color: "blue",
  },
  {
    title: "Go for a Walk",
    description: "Take a gentle walk and clear your mind.",
    image: walkingImage,
    button: "Let's Walk",
    icon: FiSun,
    route: "/walking",
    color: "peach",
  },
  {
    title: "Venting Journal",
    description: "Express your feelings in a private space.",
    image: journalImage,
    button: "Start Writing",
    icon: FiEdit3,
    route: "/venting-journal",
    color: "purple",
  },
];

export default function Angry() {
  const navigate = useNavigate();
  const location = useLocation();

  const mood = location.state?.mood || "Angry";
  const activities = location.state?.activities || [];

  const [ready, setReady] = useState(
    location.state?.ready || false
  );

  // Back Navigation

  const handleBack = () => {
    if (ready) {
      setReady(false);
    } else {
      navigate("/checkin", {
        state: {
          mood,
          activities,
        },
      });
    }
  };

  // Open Selected Activity

  const handleActivity = (route) => {
    navigate(route, {
      state: {
        mood,
        activities,
        from: "/angry",
        ready: true,
      },
    });
  };

  // Explore Hobbies

  const handleExplore = () => {
    navigate("/hobbies", {
      state: {
        mood,
        activities,
        from: "/angry",
        ready: true,
      },
    });
  };

  // Finish and Reflect

  const handleFinish = () => {
    navigate("/kindness-ripple", {
      state: {
        mood,
        activities,
        from: "/angry",
      },
    });
  };

  return (
    <main className="cc-angry-page">

      {/* Back Button */}

      <button
        type="button"
        className="cc-angry-back"
        onClick={handleBack}
      >
        <FiArrowLeft />
        Back
      </button>

      {/* Page Heading */}

      <header className="cc-angry-heading">

        <h1>Feeling Angry?</h1>

        <p>
          It's okay to feel angry. What matters is how you respond.
        </p>

      </header>

      {!ready ? (

        /* =====================================
           STAGE 1 — TAKE A MOMENT
        ===================================== */

        <section className="cc-angry-panel">

          <div className="cc-angry-pause-content">

            {/* Calming Photograph */}

            <div className="cc-angry-visual-photo">

              <img
                src={angryImage}
                alt="A peaceful scene for a quiet moment"
              />

            </div>

            {/* Emotional Guidance */}

            <div className="cc-angry-guidance">

              <h2>Give yourself a moment.</h2>

              <p className="cc-angry-intro">
                You don't have to respond, explain yourself,
                or solve everything right now.
              </p>

              <div className="cc-angry-tip">

                <FiCheckCircle />

                <p>
                  Step away from the situation if you can.
                </p>

              </div>

              <div className="cc-angry-tip">

                <FiCheckCircle />

                <p>
                  Avoid sending angry messages or making
                  impulsive decisions.
                </p>

              </div>

              <div className="cc-angry-tip">

                <FiCheckCircle />

                <p>
                  Give yourself some space before continuing
                  a difficult conversation.
                </p>

              </div>

              <div className="cc-angry-tip">

                <FiCheckCircle />

                <p>
                  Relax your shoulders and notice how
                  your body feels.
                </p>

              </div>

            </div>

          </div>

          {/* Gentle Reminder */}

          <div className="cc-angry-reminder">

            <FiHeart />

            <div>

              <h3>
                Already reacted in a way you regret?
              </h3>

              <p>
                You can still choose what happens next.
                Give yourself some space before trying
                to resolve the situation.
              </p>

            </div>

          </div>

          {/* Continue When Ready */}

          <div className="cc-angry-ready-section">

            <p>
              There's no rush. Continue whenever you feel ready.
            </p>

            <button
              type="button"
              className="cc-angry-ready"
              onClick={() => setReady(true)}
            >
              I'm Ready to Reset

              <FiArrowRight />

            </button>

          </div>

        </section>

      ) : (

        /* =====================================
           STAGE 2 — CHOOSE AN ACTIVITY
        ===================================== */

        <section className="cc-angry-panel">

          {/* Activity Heading */}

          <div className="cc-angry-activity-heading">

            <h2>
              Choose a gentle activity to reset.
            </h2>

            <p>
              Do what feels comfortable for you right now.
            </p>

          </div>

          {/* Activity Cards */}

          <div className="cc-angry-activity-grid">

            {angryActivities.map((activity) => {

              const Icon = activity.icon;

              return (

                <article
                  key={activity.title}
                  className={`cc-angry-activity-card ${activity.color}`}
                >

                  {/* Activity Photograph */}

                  <div className="cc-angry-activity-image">

                    <img
                      src={activity.image}
                      alt={activity.title}
                    />

                  </div>

                  {/* Activity Title */}

                  <h3>{activity.title}</h3>

                  {/* Activity Description */}

                  <p>{activity.description}</p>

                  {/* Individual Activity Button */}

                  <button
                    type="button"
                    className="cc-angry-activity-button"
                    onClick={() =>
  navigate(activity.route, {
    state: {
      ...location.state,
      from: "/angry",
    },
  })
}
                  >

                    <Icon size={16} />

                    {activity.button}

                    <FiArrowRight size={15} />

                  </button>

                </article>

              );

            })}

          </div>

          {/* Return to Stage 1 */}

          <div className="cc-angry-more-time">

            <button
              type="button"
              onClick={() => setReady(false)}
            >

              <FiArrowLeft />

              I Need More Time

            </button>

          </div>

        </section>

      )}

      {/* Safety and Support */}

      <div className="cc-angry-support">

        <FiShield />

        <p>

          <strong>
            Need support right now?
          </strong>{" "}

          If you feel unsafe or might hurt yourself or
          someone else, move somewhere safe and seek
          immediate help. Call 911 if there is immediate danger.
          You can also reach out to a trusted person or counsellor.

        </p>

      </div>

      {/* Bottom Navigation */}

      <div
        className="cc-angry-bottom"
        style={{
          gap: "14px",
          flexWrap: "wrap",
        }}
      >

        {/* Explore Hobbies */}

        {ready && (

          <button
            type="button"
            className="cc-angry-finish"
            style={{
              background: "transparent",
              color: "#008578",
              border: "1px solid #0aa497",
            }}
            onClick={handleExplore}
          >

            Explore Hobbies

            <FiArrowRight />

          </button>

        )}

        {/* Finish and Reflect */}

        <button
          type="button"
          className="cc-angry-finish"
          onClick={handleFinish}
        >

          {ready
            ? "Finish & Reflect"
            : "Skip & Reflect"}

          <FiArrowRight />

        </button>

      </div>

    </main>
  );
}
