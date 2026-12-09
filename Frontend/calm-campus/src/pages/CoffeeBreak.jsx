import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import useActivityTracking from "../hooks/useActivityTracking";
import { FiArrowLeft, FiCoffee, FiMapPin, FiArrowRight, FiCheckCircle, FiExternalLink, FiHome } from "react-icons/fi";
import homeCoffeeImage from "../assets/coffee-home.jpg";
import cafeImage from "../assets/coffee-shop.jpg";

export default function CoffeeBreak() {
  const navigate = useNavigate();
  const location = useLocation();
  const { completeActivity, getActivityState, saving, error } = useActivityTracking(location.state || {});
  const [showRecipe, setShowRecipe] = useState(false);
  const [completed, setCompleted] = useState(false);

  const go = route => {
    if (!saving) navigate(route, { state: getActivityState({ from: "/coffee-break" }) });
  };
  const back = () => {
    if (saving) return;
    if (showRecipe) setShowRecipe(false);
    else navigate(location.state?.from || "/checkin", { state: getActivityState() });
  };
  const complete = async () => {
    if (saving) return;
    if (await completeActivity("Coffee Break")) {
      setCompleted(true);
      setShowRecipe(false);
    }
  };

  return (
    <main className="cc-coffee-page">
      <button type="button" className="cc-coffee-back" onClick={back}><FiArrowLeft /> Back</button>
      <header className="cc-coffee-heading">
        <h1><FiCoffee /> Take a Coffee Break</h1>
        <p>Sometimes, a little break and a comforting drink can make the day feel lighter.</p>
      </header>
      {!showRecipe ? (
        <section className="cc-coffee-grid">
          <article className="cc-coffee-card">
            <div className="cc-coffee-image"><img src={homeCoffeeImage} alt="A freshly prepared cup of coffee" /></div>
            <div className="cc-coffee-card-content">
              <h2>Make Coffee at Home</h2>
              <p>Slow down and prepare a comforting cup of coffee in your own space.</p>
              <button type="button" className="cc-coffee-card-button" onClick={() => setShowRecipe(true)} disabled={saving}><FiHome /> View Recipe <FiArrowRight /></button>
            </div>
          </article>
          <article className="cc-coffee-card">
            <div className="cc-coffee-image"><img src={cafeImage} alt="A cozy coffee shop" /></div>
            <div className="cc-coffee-card-content">
              <h2>Find a Coffee Shop Nearby</h2>
              <p>Step outside, explore a cozy café, and enjoy a little change of scenery.</p>
              <button type="button" className="cc-coffee-card-button" onClick={() => window.open("https://www.google.com/maps/search/?api=1&query=coffee+shops+near+me", "_blank", "noopener,noreferrer")}><FiMapPin /> Find Nearby Cafés <FiExternalLink /></button>
            </div>
          </article>
        </section>
      ) : (
        <section className="cc-coffee-recipe">
          <div className="cc-coffee-recipe-image"><img src={homeCoffeeImage} alt="Homemade coffee in a mug" /></div>
          <div className="cc-coffee-recipe-content">
            <span className="cc-coffee-recipe-tag">☕ Easy • 5 minutes</span>
            <h2>Make Your Own Cozy Coffee</h2>
            <p className="cc-coffee-recipe-intro">A simple, comforting coffee you can make without a coffee machine.</p>
            <h3>Ingredients</h3>
            <ul>
              <li>1 teaspoon instant coffee</li>
              <li>1 cup hot milk or plant-based milk</li>
              <li>1 teaspoon sugar or honey (optional)</li>
              <li>A pinch of cinnamon (optional)</li>
            </ul>
            <h3>Instructions</h3>
            <ol>
              <li>Add instant coffee to your favourite mug.</li>
              <li>Add a little hot water and stir until dissolved.</li>
              <li>Pour in warm milk and mix gently.</li>
              <li>Add sweetener or cinnamon if you like.</li>
              <li>Find a comfortable spot and enjoy your coffee.</li>
            </ol>
            <div className="cc-coffee-recipe-actions">
              <button type="button" className="cc-coffee-recipe-back" onClick={() => setShowRecipe(false)} disabled={saving}>← Other Options</button>
              <button type="button" className="cc-coffee-recipe-done" onClick={complete} disabled={saving}><FiCheckCircle /> I Made My Coffee</button>
            </div>
          </div>
        </section>
      )}
      {!showRecipe && (completed ? (
        <p className="cc-coffee-success" role="status"><FiCheckCircle /> Coffee break completed. Enjoy your little moment!</p>
      ) : (
        <button type="button" className="cc-coffee-recipe-done cc-coffee-complete-btn" onClick={complete} disabled={saving}>
          <FiCheckCircle /> I've Finished My Coffee Break
        </button>
      ))}
      {error && <p role="alert" className="auth-error">{error} Please try again.</p>}
      {saving && <p role="status">Saving activity...</p>}
      <div className="cc-coffee-bottom">
        <button type="button" className="cc-coffee-explore" onClick={() => go("/hobbies")} disabled={saving}>Explore Hobbies →</button>
        <button type="button" className="cc-coffee-finish" onClick={() => go("/kindness-ripple")} disabled={saving}>Finish &amp; Reflect →</button>
      </div>
    </main>
  );
}
