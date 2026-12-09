
import { useLocation, useNavigate } from "react-router-dom";
import {
  FiEdit3,
  FiCoffee,
  FiMessageCircle,
} from "react-icons/fi";

import journalImage from "../assets/sad-journal.jpg";
import coffeeImage from "../assets/coffee-break.jpg";
import talkImage from "../assets/talk-to-someone.jpg";

const sadActivities = [
  {
    title: "Venting Journal",
    description:
      "A private space to write down your feelings without judgment.",
    button: "Write Now",
    route: "/venting-journal",
    image: journalImage,
    icon: FiEdit3,
  },
  {
    title: "Go for a Coffee",
    description:
      "Take a little break and enjoy your favourite warm drink.",
    button: "Coffee Break",
    route: "/coffee-break",
    image: coffeeImage,
    icon: FiCoffee,
  },
  {
    title: "Talk to Someone",
    description:
      "Reach out to someone you trust and share how you feel.",
    button: "Talk Now",
    route: "/talk-to-someone",
    image: talkImage,
    icon: FiMessageCircle,
  },
];

export default function Sad() {
  const navigate = useNavigate();
  const location = useLocation();

  const mood = location.state?.mood || "Sad";
  const activities = location.state?.activities || [];

  const handleNavigate = (route) => {
    navigate(route, {
      state: {
        mood,
        activities,
        from: "/sad",
      },
    });
  };

  return (
    <main className="cc-sad-page">
      <button
        type="button"
        className="cc-sad-back"
        onClick={() =>
          navigate("/checkin", {
            state: { mood, activities },
          })
        }
      >
        ← Back
      </button>

      <header className="cc-sad-heading">
        <h1>Feeling Sad?</h1>
        <p>
          It's okay to feel this way. Here are some gentle
          activities that might help you feel a little better.
        </p>
      </header>

      <section
        className="cc-sad-grid"
        aria-label="Activities for feeling sad"
      >
        {sadActivities.map((activity) => {
          const Icon = activity.icon;

          return (
            <article
              className="cc-sad-card"
              key={activity.title}
            >
              <div className="cc-sad-image">
                <img
                  src={activity.image}
                  alt={activity.title}
                />
              </div>

              <div className="cc-sad-card-body">
                <h2>{activity.title}</h2>

                <p>{activity.description}</p>

                <button
                  type="button"
                  className="cc-sad-card-button"
                  onClick={() =>
  navigate(activity.route, {
    state: {
      ...location.state,
      from: "/sad",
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

      <div className="cc-sad-bottom">
        <button
          type="button"
          className="cc-sad-explore"
          onClick={() => handleNavigate("/hobbies")}
        >
          Explore Hobbies →
        </button>
      </div>
    </main>
  );
}

