
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import {
  FiArrowLeft,
  FiArrowRight,
  FiCoffee,
  FiWind,
  FiMusic,
  FiSun,
  FiEdit3,
  FiHeart,
  FiMessageCircle,
  FiUsers,
} from "react-icons/fi";

// Activity Images

import coffeeImage from "../assets/coffee-break.jpg";
import breathingImage from "../assets/breathing.jpg";
import danceImage from "../assets/dance.jpg";
import walkingImage from "../assets/walking.jpg";
import ventingImage from "../assets/venting-journal.jpg";
import gratitudeImage from "../assets/gratitude-journal.jpg";
import talkImage from "../assets/talk-to-someone.jpg";
import companionImage from "../assets/calm-companion.jpg";

// Categories

const categories = [
  "All",
  "Active",
  "Creative",
  "Social",
  "Mindful",
];

// Activities

const hobbies = [
  {
    title: "Coffee Break",
    description: "Enjoy a warm drink and a peaceful moment.",
    button: "Take a Break",
    image: coffeeImage,
    icon: FiCoffee,
    category: "Mindful",
    route: "/coffee-break",
    position: "center",
  },
  {
    title: "Breathing & Meditation",
    description: "Slow down and reconnect with yourself.",
    button: "Find Your Calm",
    image: breathingImage,
    icon: FiWind,
    category: "Mindful",
    route: "/stress-relief",
    position: "center",
    preserveImage: true,
  },
  {
    title: "Dance It Out",
    description: "Lift your spirits with music and movement.",
    button: "Let's Dance",
    image: danceImage,
    icon: FiMusic,
    category: "Active",
    route: "/dance",
    position: "center top",
    preserveImage: true,
  },
  {
    title: "Go for a Walk",
    description: "Enjoy some fresh air and gentle movement.",
    button: "Let's Walk",
    image: walkingImage,
    icon: FiSun,
    category: "Active",
    route: "/walking",
    position: "center",
  },
  {
    title: "Venting Journal",
    description: "Let your thoughts and feelings flow freely.",
    button: "Start Writing",
    image: ventingImage,
    icon: FiEdit3,
    category: "Creative",
    route: "/venting-journal",
    position: "center",
  },
  {
    title: "Gratitude Journal",
    description: "Appreciate the little moments in your life.",
    button: "Practice Gratitude",
    image: gratitudeImage,
    icon: FiHeart,
    category: "Creative",
    route: "/gratitude-journal",
    position: "center",
  },
  {
    title: "Talk to Someone",
    description: "Reconnect with someone you trust.",
    button: "Connect Now",
    image: talkImage,
    icon: FiUsers,
    category: "Social",
    route: "/talk-to-someone",
    position: "center top",
    preserveImage: true,
  },
  {
    title: "Calm Companion",
    description: "A supportive space to express your feelings.",
    button: "Let's Talk",
    image: companionImage,
    icon: FiMessageCircle,
    category: "Social",
    route: "/calm-companion",
    position: "center",
    preserveImage: true,
  },
];

export default function Hobbies() {
  const navigate = useNavigate();
  const location = useLocation();

  const mood = location.state?.mood || null;
  const activities = location.state?.activities || [];
  const previousPage = location.state?.from || "/checkin";

  const [selectedCategory, setSelectedCategory] = useState(
    location.state?.selectedCategory || "All"
  );

  // Filter Activities

  const filteredHobbies =
    selectedCategory === "All"
      ? hobbies
      : hobbies.filter(
          (hobby) => hobby.category === selectedCategory
        );

  // Open Selected Activity

  const handleActivity = (route) => {
    navigate(route, {
      state: {
        mood,
        activities,
        from: "/hobbies",
        selectedCategory,
      },
    });
  };

  // Back Navigation

  const handleBack = () => {
    navigate(
      previousPage === "/hobbies"
        ? "/checkin"
        : previousPage,
      {
        state: {
          mood,
          activities,
          ready: previousPage === "/angry",
        },
      }
    );
  };

  // Finish and Reflect

  const handleFinish = () => {
    navigate("/kindness-ripple", {
      state: {
        mood,
        activities,
        from: "/hobbies",
      },
    });
  };

  return (
    <main className="cc-library-page">

      {/* Back Button */}

      <button
        type="button"
        className="cc-library-back"
        onClick={handleBack}
      >
        <FiArrowLeft />
        Back
      </button>

      {/* Page Heading */}

      <header className="cc-library-heading">

        <h1>Explore Hobbies 🌿</h1>

        <p>
          Find activities that match your mood,
          interests, and routine.
        </p>

      </header>

      {/* Category Filters */}

      <div
        className="cc-library-categories"
        role="group"
        aria-label="Filter activities by category"
      >

        {categories.map((category) => (

          <button
            type="button"
            key={category}
            className={`cc-library-category ${
              selectedCategory === category
                ? "active"
                : ""
            }`}
            aria-pressed={selectedCategory === category}
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </button>

        ))}

      </div>

      {/* Activity Cards */}

      <section className="cc-library-grid">

        {filteredHobbies.map((hobby) => {

          const Icon = hobby.icon;

          return (

            <article
              className="cc-library-card"
              key={hobby.title}
            >

              {/* Activity Image */}

              <div className="cc-library-image">

              <img
              src={hobby.image}
              alt={hobby.title}
              className={`cc-library-photo ${
              hobby.route.replace("/", "")
              }`}
              />
              </div>

              {/* Activity Details */}

              <div className="cc-library-card-body">

                <span
                  className={`cc-library-tag ${hobby.category.toLowerCase()}`}
                >
                  {hobby.category}
                </span>

                <h2>{hobby.title}</h2>

                <p>{hobby.description}</p>

                <button
                  type="button"
                  className="cc-library-card-button"
                  onClick={() =>
                    handleActivity(hobby.route)
                  }
                >

                  <Icon size={16} />

                  {hobby.button}

                  <FiArrowRight size={15} />

                </button>

              </div>

            </article>

          );
        })}

      </section>

      {/* Bottom Navigation */}

      <div className="cc-library-bottom">

        <button
          type="button"
          className="cc-library-finish"
          onClick={handleFinish}
        >
          Finish &amp; Reflect
          <FiArrowRight />
        </button>

      </div>

    </main>
  );
}

