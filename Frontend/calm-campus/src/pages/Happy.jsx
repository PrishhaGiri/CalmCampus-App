import { useLocation, useNavigate } from "react-router-dom";
import {
  FiArrowLeft,
  FiArrowRight,
  FiBookOpen,
  FiMusic,
} from "react-icons/fi";

import gratitudeImage from "../assets/gratitude-journal.jpg";
import danceImage from "../assets/dance.jpg";

const happyActivities = [
  {
    title: "Gratitude Journal",
    description: "Capture what made you smile today.",
    button: "Start Writing",
    image: gratitudeImage,
    route: "/gratitude-journal",
    icon: FiBookOpen,
  },
  {
    title: "Dance It Out",
    description: "Celebrate your happiness with music and movement.",
    button: "Let's Dance",
    image: danceImage,
    route: "/dance",
    icon: FiMusic,
  },
];

export default function Happy() {
  const navigate = useNavigate();
  const location = useLocation();

  const mood = location.state?.mood || "Happy";
  const activities = location.state?.activities || [];

  const handleNavigate = (route) => {
    navigate(route, {
      state: {
        mood,
        activities,
        from: "/happy",
      },
    });
  };

  return (
    <main className="cc-happy-page">

      <button
        type="button"
        className="cc-happy-back"
        onClick={() =>
          navigate("/checkin", {
            state: { mood, activities },
          })
        }
      >
        <FiArrowLeft />
        Back
      </button>

      <header className="cc-happy-heading">
        <h1>Hold Onto This Happiness 🌻</h1>

        <p>
          Every happy moment deserves to be celebrated,
          big or small.
        </p>
      </header>

      <section className="cc-happy-grid">
        {happyActivities.map((activity) => {
          const Icon = activity.icon;

          return (
            <article
              className="cc-happy-card"
              key={activity.title}
            >
              <div className="cc-happy-image">
                <img
                  src={activity.image}
                  alt={activity.title}
                />
              </div>

              <div className="cc-happy-card-body">
                <h2>{activity.title}</h2>

                <p>{activity.description}</p>

                <button
                  type="button"
                  className="cc-happy-card-button"
                  onClick={() =>
                    handleNavigate(activity.route)
                  }
                >
                  <Icon size={17} />

                  {activity.button}

                  <FiArrowRight size={16} />
                </button>
              </div>
            </article>
          );
        })}
      </section>

      <div className="cc-happy-bottom">
        <button
          type="button"
          className="cc-happy-explore"
          onClick={() => handleNavigate("/hobbies")}
        >
          Explore Hobbies
          <FiArrowRight />
        </button>
      </div>

    </main>
  );
}