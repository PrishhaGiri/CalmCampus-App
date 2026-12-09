
import { useLocation, useNavigate } from "react-router-dom";
import talkImage from "../assets/talk-to-someone.jpg";
import companionImage from "../assets/calm-companion.jpg";
import walkingImage from "../assets/walking.jpg";

const pageContent = {
 "/lonely": {
  emoji: "🫂",
  title: "You're Not Alone",
  description:
    "Choose what feels right for you today.",
  activities: [
    {
      label: "💬 Talk to Someone",
      description:
        "Reach out to a friend or family member.",
      path: "/talk-to-someone",
    },
    {
      label: "🤖 Calm Companion",
      description:
        "Have a supportive conversation.",
      path: "/calm-companion",
    },
    {
      label: "🚶 Go for a Walk",
      description:
        "Start a walking session and track your progress.",
      path: "/walking",
    },
  ],
},
  "/sad": {
    emoji: "😢",
    title: "A Space for Your Feelings",
    description:
      "It's okay to feel sad. Give yourself a moment to reflect.",
    activities: [
      {
        label: "📖 Venting Journal",
        description: "Write down what's on your mind.",
        path: "/hobbies",
      },
    ],
  },

  "/happy": {
    emoji: "😊",
    title: "Capture This Moment",
    description:
      "Take a moment to appreciate the good things in your day.",
    activities: [
      {
        label: "💚 Gratitude Journal",
        description: "Reflect on five things you're grateful for.",
        path: "/hobbies",
      },
    ],
  },

  "/angry": {
    emoji: "😠",
    title: "Let's Reset Together",
    description:
      "Feeling angry is natural. Choose a gentle activity to reset.",
    activities: [
      {
        label: "🔢 Count to 10",
        description: "Slow down and count at your own pace.",
        path: "/hobbies",
      },
      {
        label: "🌬️ Take a Breather",
        description: "Open the breathing and meditation exercise.",
        path: "/stress-relief",
      },
      {
        label: "🏃 Exercise",
        description: "Try some movement or a short walk.",
        path: "/hobbies",
      },
      {
        label: "🙆 Stretch",
        description: "Try gentle neck and shoulder stretches.",
        path: "/hobbies",
      },
    ],
  },
};

function EmotionActivity() {
  const navigate = useNavigate();
  const location = useLocation();

  const page = pageContent[location.pathname];
  const mood = location.state?.mood || "";

  if (!page) {
    return null;
  }

  return (
      <main className="emotion-page">
  <div className="checkin-blob blob-top" />
  <div className="checkin-blob blob-bottom" />

  <div className="emotion-topbar">
    <button
      type="button"
      className="emotion-back-btn"
      onClick={() => navigate("/checkin")}
    >
      ← Back
    </button>
  </div>

  <section className="emotion-activity-container">

       <div className="emotion-page-heading">
  <h1>
    {page.title}
    <span className="emotion-page-emoji">
      {page.emoji}
    </span>
  </h1>

  <p>{page.description}</p>
</div>

        <div className="emotion-activity-grid">
          {page.activities.map((activity) => (
            <button
              key={activity.label}
              className="emotion-activity-card"
              onClick={() =>
                navigate(activity.path, {
                  state: {
                    mood,
                    from: location.pathname,
                  },
                })
              }
            >
              <h2>{activity.label}</h2>
              <p>{activity.description}</p>
              <span>Explore →</span>
            </button>
          ))}
        </div>
        {location.pathname === "/lonely" && (
  <div className="emotion-bottom-actions">
    <button
      type="button"
      className="emotion-explore-hobbies-btn"
      onClick={() =>
        navigate("/hobbies", {
          state: {
            mood,
            from: "/lonely",
          },
        })
      }
    >
      Explore Hobbies <span aria-hidden="true">→</span>
    </button>
  </div>
)}
      </section>
    </main>
  );
}

export default EmotionActivity;
