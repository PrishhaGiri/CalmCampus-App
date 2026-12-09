
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import {
  FiArrowLeft,
  FiArrowRight,
  FiExternalLink,
  FiHeadphones,
  FiHeart,
  FiCheckCircle,
} from "react-icons/fi";

import {
  FaSpotify,
  FaApple,
  FaYoutube,
  FaSoundcloud,
} from "react-icons/fa";

import danceImage from "../assets/dance.jpg";
import "./Dance.css";

const musicPlatforms = [
  {
    name: "Spotify",
    url: "https://open.spotify.com/",
    icon: FaSpotify,
    color: "spotify",
  },
  {
    name: "Apple Music",
    url: "https://music.apple.com/",
    icon: FaApple,
    color: "apple",
  },
  {
    name: "YouTube Music",
    url: "https://music.youtube.com/",
    icon: FaYoutube,
    color: "youtube",
  },
  {
    name: "SoundCloud",
    url: "https://soundcloud.com/",
    icon: FaSoundcloud,
    color: "soundcloud",
  },
];

export default function Dance() {
  const navigate = useNavigate();
  const location = useLocation();

  const mood = location.state?.mood ?? null;

  const previousActivities =
    location.state?.activities || [];

  const previousPage =
    location.state?.from || "/happy";

  const [completed, setCompleted] = useState(
    previousActivities.includes("Dance It Out")
  );

  const getNavigationState = () => {
    const activities = completed
      ? [...new Set([...previousActivities, "Dance It Out"])]
      : previousActivities;

    return {
      ...location.state,
      mood,
      activities,
      from: "/dance",
    };
  };

  const handleBack = () => {
    navigate(previousPage, {
      state: getNavigationState(),
    });
  };

  const handleExplore = () => {
    navigate("/hobbies", {
      state: getNavigationState(),
    });
  };

  const handleFinish = () => {
    navigate("/kindness-ripple", {
      state: getNavigationState(),
    });
  };

  return (
    <main className="cc-dance-new-page">

      {/* Back Button */}

      <button
        type="button"
        className="cc-dance-new-back"
        onClick={handleBack}
      >
        <FiArrowLeft />
        Back
      </button>

      {/* Page Heading */}

      <header className="cc-dance-new-heading">

        <h1>Dance It Out 🎶</h1>

        <p>
          Let go of your worries and move to your own rhythm.
        </p>

      </header>

      {/* Main Panel */}

      <section className="cc-dance-new-panel">

        <div className="cc-dance-new-grid">

          {/* Left Side */}

          <div className="cc-dance-new-visual">

            <img
              src={danceImage}
              alt="Enjoying music and dancing freely"
              className="cc-dance-new-photo"
            />

            <div className="cc-dance-new-message">

              <h2>Your music. Your moves.</h2>

              <p>
                No rules, no perfect steps. Just you,
                your favourite music and a moment of happiness.
              </p>

            </div>

          </div>

          {/* Right Side */}

          <div className="cc-dance-new-platforms">

            <h2>Choose your music</h2>

            <p className="cc-dance-new-description">
              Connect with your favourite music platform.
            </p>

            <div className="cc-dance-new-platform-list">

              {musicPlatforms.map((platform) => {
                const Icon = platform.icon;

                return (
                  <a
                    key={platform.name}
                    href={platform.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`cc-dance-new-platform ${platform.color}`}
                    aria-label={`Open ${platform.name} in a new tab`}
                  >

                    <Icon className="cc-dance-new-platform-icon" />

                    <span>{platform.name}</span>

                    <FiExternalLink
                      className="cc-dance-new-external"
                    />

                  </a>
                );
              })}

            </div>

            {/* Other Music Options */}

            <div className="cc-dance-new-divider">
              <span />
              <small>OR</small>
              <span />
            </div>

            <div className="cc-dance-new-own-music">

              <FiHeadphones />

              <div>
                <h3>Use your own music</h3>

                <p>
                  Play music from any other app or device.
                </p>
              </div>

            </div>

          </div>

        </div>

        {/* Activity Completion */}

        <div className="cc-dance-new-completion">

          {completed ? (

            <div
              className="cc-dance-new-success"
              role="status"
            >
              <FiCheckCircle />
              Activity Completed! Well done.
            </div>

          ) : (

            <button
              type="button"
              className="cc-dance-new-complete"
              onClick={() => setCompleted(true)}
            >
              <FiCheckCircle />
              I've Finished Dancing
            </button>

          )}

        </div>

      </section>

      {/* Gentle Reminder */}

      <div className="cc-dance-new-reminder">
        <FiHeart />
        <span>
          Dance for yourself, not for perfection.
        </span>
      </div>

      {/* Bottom Navigation */}

      <div className="cc-dance-new-bottom">

        <button
          type="button"
          className="cc-dance-new-explore"
          onClick={handleExplore}
        >
          Explore Hobbies
        </button>

        <button
          type="button"
          className="cc-dance-new-finish"
          onClick={handleFinish}
        >
         {completed ? "Continue" : "Skip Activity"}
          <FiArrowRight />
        </button>

      </div>

    </main>
  );
}
