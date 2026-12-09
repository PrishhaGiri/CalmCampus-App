
import { useLocation, useNavigate } from "react-router-dom";
import {
  FiMessageCircle,
  FiHeart,
  FiArrowRight,
} from "react-icons/fi";

import talkImage from "../assets/talk-to-someone.jpg";
import companionImage from "../assets/calm-companion.jpg";
import walkingImage from "../assets/walking.jpg";

const lonelyActivities = [
  {
    title: "Talk to Someone",
    description:
      "Reach out to someone you trust and share how you feel.",
    button: "Talk Now",
    route: "/talk-to-someone",
    image: talkImage,
    icon: FiMessageCircle,
  },
  {
    title: "Calm Companion",
    description:
      "A friendly space to talk, reflect, and feel a little less alone.",
    button: "Let's Chat",
    route: "/calm-companion",
    image: companionImage,
    icon: FiHeart,
  },
  {
    title: "Go for a Walk",
    description:
      "Take a gentle walk, clear your mind, and enjoy a little fresh air.",
    button: "Start Walking",
    route: "/walking",
    image: walkingImage,
    icon: FiArrowRight,
  },
];

export default function Lonely() {
  const navigate = useNavigate();
  const location = useLocation();

  const mood = location.state?.mood || "Lonely";
  const activities = location.state?.activities || [];

  const handleNavigate = (route) => {
    navigate(route, {
      state: {
        mood,
        activities,
        from: "/lonely",
      },
    });
  };

  return (
    <main className="cc-lonely-page">
      <button
        type="button"
        className="cc-lonely-back"
        onClick={() =>
          navigate("/checkin", {
            state: { mood, activities },
          })
        }
      >
        ← Back
      </button>

      <header className="cc-lonely-heading">
        <h1>You're Not Alone 🫂</h1>
        <p>
          It's okay to feel lonely sometimes. Here are a few
          gentle ways to feel more connected.
        </p>
      </header>

      <section
        className="cc-lonely-grid"
        aria-label="Activities for feeling lonely"
      >
        {lonelyActivities.map((activity) => {
          const Icon = activity.icon;

          return (
            <article
              className="cc-lonely-card"
              key={activity.title}
            >
              <div className="cc-lonely-image">
                <img
                  src={activity.image}
                  alt={activity.title}
                />
              </div>

              <div className="cc-lonely-card-body">
                <h2>{activity.title}</h2>

                <p>{activity.description}</p>

                <button
                  type="button"
                  className="cc-lonely-card-button"
                  onClick={() =>
  navigate(activity.route, {
    state: {
      ...location.state,
      from: "/lonely",
    },
  })
}
                >
                  <Icon size={17} />
                  <span>{activity.button}</span>
                  <span aria-hidden="true">→</span>
                </button>
              </div>
            </article>
          );
        })}
      </section>

      <div className="cc-lonely-bottom">
        <button
          type="button"
          className="cc-lonely-explore"
          onClick={() => handleNavigate("/hobbies")}
        >
          Explore Hobbies →
        </button>
      </div>
    </main>
  );
}

