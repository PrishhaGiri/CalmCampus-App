
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  FiArrowLeft,
  FiCoffee,
  FiMapPin,
  FiArrowRight,
  FiCheckCircle,
  FiExternalLink,
  FiHome,
} from "react-icons/fi";

import homeCoffeeImage from "../assets/coffee-home.jpg";
import cafeImage from "../assets/coffee-shop.jpg";

const COFFEE_MAP_URL =
  "https://www.google.com/maps/search/?api=1&query=coffee+shops+near+me";

export default function CoffeeBreak() {
  const navigate = useNavigate();
  const location = useLocation();

  const mood = location.state?.mood || "Sad";
  const previousActivities = location.state?.activities || [];

  const previousPage = location.state?.from || "/sad";

  const [showRecipe, setShowRecipe] = useState(false);
  const [completed, setCompleted] = useState(false);

  const getNavigationState = () => ({
    mood,
    from: "/coffee-break",
    activities: completed
      ? [...new Set([...previousActivities, "Coffee Break"])]
      : previousActivities,
  });

  const handleBack = () => {
    if (showRecipe) {
      setShowRecipe(false);
      return;
    }

    navigate(previousPage, {
      state: {
        mood,
        activities: getNavigationState().activities,
      },
    });
  };

  const handleFindCoffee = () => {
    window.open(
      COFFEE_MAP_URL,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const handleFinish = () => {
    navigate("/kindness-ripple", {
      state: getNavigationState(),
    });
  };

  const handleExplore = () => {
    navigate("/hobbies", {
      state: getNavigationState(),
    });
  };

  return (
    <main className="cc-coffee-page">
      <button
        type="button"
        className="cc-coffee-back"
        onClick={handleBack}
      >
        <FiArrowLeft />
        Back
      </button>

      <header className="cc-coffee-heading">
        <h1>
          <FiCoffee />
          Take a Coffee Break
        </h1>

        <p>
          Sometimes, a little break and a comforting drink
          can make the day feel lighter.
        </p>
      </header>

      {!showRecipe ? (
        <section className="cc-coffee-grid">
          <article className="cc-coffee-card">
            <div className="cc-coffee-image">
              <img
                src={homeCoffeeImage}
                alt="A freshly prepared cup of coffee"
              />
            </div>

            <div className="cc-coffee-card-content">
              <h2>Make Coffee at Home</h2>

              <p>
                Slow down and prepare a comforting cup of
                coffee in your own space.
              </p>

              <button
                type="button"
                className="cc-coffee-card-button"
                onClick={() => setShowRecipe(true)}
              >
                <FiHome />
                View Recipe
                <FiArrowRight />
              </button>
            </div>
          </article>

          <article className="cc-coffee-card">
            <div className="cc-coffee-image">
              <img
                src={cafeImage}
                alt="A cozy coffee shop"
              />
            </div>

            <div className="cc-coffee-card-content">
              <h2>Find a Coffee Shop Nearby</h2>

              <p>
                Step outside, explore a cozy café, and enjoy
                a little change of scenery.
              </p>

              <button
                type="button"
                className="cc-coffee-card-button"
                onClick={handleFindCoffee}
              >
                <FiMapPin />
                Find Nearby Cafés
                <FiExternalLink />
              </button>
            </div>
          </article>
        </section>
      ) : (
        <section className="cc-coffee-recipe">
          <div className="cc-coffee-recipe-image">
            <img
              src={homeCoffeeImage}
              alt="Homemade coffee in a mug"
            />
          </div>

          <div className="cc-coffee-recipe-content">
            <span className="cc-coffee-recipe-tag">
              ☕ Easy • 5 minutes
            </span>

            <h2>Make Your Own Cozy Coffee</h2>

            <p className="cc-coffee-recipe-intro">
              A simple, comforting coffee you can make
              without a coffee machine.
            </p>

            <h3>Ingredients</h3>

            <ul>
              <li>1 teaspoon instant coffee</li>
              <li>1 cup hot milk or plant-based milk</li>
              <li>1 teaspoon sugar or honey (optional)</li>
              <li>A pinch of cinnamon (optional)</li>
            </ul>

            <h3>Instructions</h3>

            <ol>
              <li>
                Add instant coffee to your favourite mug.
              </li>
              <li>
                Add a little hot water and stir until dissolved.
              </li>
              <li>
                Pour in warm milk and mix gently.
              </li>
              <li>
                Add sweetener or cinnamon if you like.
              </li>
              <li>
                Find a comfortable spot and enjoy your coffee.
              </li>
            </ol>

            <div className="cc-coffee-recipe-actions">
              <button
                type="button"
                className="cc-coffee-recipe-back"
                onClick={() => setShowRecipe(false)}
              >
                ← Other Options
              </button>

              <button
                type="button"
                className="cc-coffee-recipe-done"
                onClick={() => {
                  setCompleted(true);
                  setShowRecipe(false);
                }}
              >
                <FiCheckCircle />
                I Made My Coffee
              </button>
            </div>
          </div>
        </section>
      )}

      {!showRecipe && completed && (
        <p className="cc-coffee-success" role="status">
          <FiCheckCircle />
          Coffee break completed. Enjoy your little moment!
        </p>
      )}

      <div className="cc-coffee-bottom">
        <button
          type="button"
          className="cc-coffee-explore"
          onClick={handleExplore}
        >
          Explore Hobbies →
        </button>

        <button
          type="button"
          className="cc-coffee-finish"
          onClick={handleFinish}
        >
          Finish &amp; Reflect →
        </button>
      </div>
    </main>
  );
}
