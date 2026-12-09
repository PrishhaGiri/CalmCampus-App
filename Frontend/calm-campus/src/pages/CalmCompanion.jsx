import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { FiChevronRight, FiRefreshCw } from "react-icons/fi";

import robotImage from "../assets/calm-companion.jpg";

const conversations = [
  {
    topic: "I've been missing home lately.",
    response: "What do you miss most about home?",
    options: [
      {
        text: "My family and friends",
        reply:
          "Maybe today would be a nice day to give them a call. Even a short conversation can help.",
        activities: [
          {
            label: "Talk to Someone",
            path: "/talk-to-someone",
          },
        ],
      },
      {
        text: "The familiar surroundings",
        reply:
          "How about listening to some music from home or doing something familiar?",
        activities: [
          {
            label: "Explore Hobbies",
            path: "/hobbies",
          },
        ],
      },
    ],
  },
  {
    topic: "I find it hard to make friends.",
    response:
      "Starting conversations in a new place can be difficult. What feels hardest for you?",
    options: [
      {
        text: "Starting a conversation",
        reply:
          "You could start with something small, like saying hello to someone in your class.",
        activities: [
          {
            label: "Talk to Someone",
            path: "/talk-to-someone",
          },
        ],
      },
      {
        text: "Finding people with similar interests",
        reply:
          "Doing something you enjoy can be a nice way to meet people with similar interests.",
        activities: [
          {
            label: "Explore Hobbies",
            path: "/hobbies",
          },
        ],
      },
    ],
  },
  {
    topic: "I could use some company.",
    response:
      "Would you prefer to talk to someone or spend a little time doing something you enjoy?",
    options: [
      {
        text: "Talk to someone",
        reply:
          "Is there someone you'd feel comfortable reaching out to today?",
        activities: [
          {
            label: "Talk to Someone",
            path: "/talk-to-someone",
          },
        ],
      },
      {
        text: "Do something on my own",
        reply:
          "A short walk or some music might be a nice change of pace.",
        activities: [
          {
            label: "Go for a Walk",
            path: "/walking",
          },
          {
            label: "Explore Hobbies",
            path: "/hobbies",
          },
        ],
      },
    ],
  },
  {
    topic: "I just want something to do.",
    response:
      "Sure! What kind of activity sounds good right now?",
    options: [
      {
        text: "Something relaxing",
        reply:
          "How about listening to music or trying a breathing exercise?",
        activities: [
          {
            label: "Breathing Exercise",
            path: "/stress-relief",
          },
          {
            label: "Explore Hobbies",
            path: "/hobbies",
          },
        ],
      },
      {
        text: "Something active",
        reply:
          "A little movement might feel refreshing. How about a walk?",
        activities: [
          {
            label: "Go for a Walk",
            path: "/walking",
          },
        ],
      },
    ],
  },
];

function CalmCompanion() {
  const navigate = useNavigate();
  const location = useLocation();

  const mood = location.state?.mood || "Lonely";

  const [selectedTopic, setSelectedTopic] = useState(null);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [hasCompleted, setHasCompleted] = useState(false);

  const handleTopic = (conversation) => {
    setSelectedTopic(conversation);
    setSelectedAnswer(null);
  };

  const handleAnswer = (answer) => {
    setSelectedAnswer(answer);
    setHasCompleted(true);
  };

  const handleRestart = () => {
    setSelectedTopic(null);
    setSelectedAnswer(null);
  };

  const completedActivities = [
    ...new Set([
      ...(location.state?.activities || []),
      ...(hasCompleted ? ["Calm Companion"] : []),
    ]),
  ];

  const handleBack = () => {
    const previousPage = location.state?.from || "/lonely";

    navigate(previousPage, {
      state: {
        ...location.state,
        mood,
        activities: completedActivities,
      },
    });
  };

  const handleActivity = (activity) => {
    navigate(activity.path, {
      state: {
        ...location.state,
        mood,
        from: "/calm-companion",
        activities: completedActivities,
        recommendedActivity: activity.label,
      },
    });
  };

  const handleFinish = () => {
    navigate("/kindness-ripple", {
      state: {
        ...location.state,
        mood,
        activities: completedActivities,
        from: "/calm-companion",
      },
    });
  };

  return (
    <main className="cc-cc-page">

      {/* Top navigation */}

      <div className="cc-cc-topbar">

        <button
          type="button"
          className="cc-cc-back"
          onClick={handleBack}
        >
          ← Back
        </button>

        {selectedTopic && (
          <button
            type="button"
            className="cc-cc-restart"
            onClick={handleRestart}
          >
            <FiRefreshCw /> Start over
          </button>
        )}

      </div>

      <div className="cc-cc-container">

        {/* Robot and greeting */}

        <header className="cc-cc-heading">

          <img
            src={robotImage}
            alt="Calm Companion robot"
            className="cc-cc-avatar"
          />

          <h1>
            {selectedTopic
              ? "Calm Companion"
              : "Hey, how are you doing?"}
          </h1>

          <p>
            {selectedTopic
              ? "Take your time."
              : "What's been on your mind lately?"}
          </p>

        </header>

        {/* Welcome screen */}

        {!selectedTopic && (
          <section className="cc-cc-welcome">

            <div className="cc-cc-options">

              {conversations.map((conversation) => (
                <button
                  key={conversation.topic}
                  type="button"
                  className="cc-cc-option"
                  onClick={() => handleTopic(conversation)}
                >
                  <span>{conversation.topic}</span>
                  <FiChevronRight />
                </button>
              ))}

            </div>

            <p className="cc-cc-hint">
              Choose something to start a conversation.
            </p>

          </section>
        )}

        {/* Conversation screen */}

        {selectedTopic && (
          <section
            className="cc-cc-conversation"
            aria-label="Calm Companion conversation"
          >

            <div className="cc-cc-messages" aria-live="polite">

              {/* Selected topic */}

              <div className="cc-cc-message user">
                <div className="cc-cc-bubble">
                  {selectedTopic.topic}
                </div>
              </div>

              {/* Companion response */}

              <div className="cc-cc-message bot">
                <div className="cc-cc-bubble">
                  {selectedTopic.response}
                </div>
              </div>

              {/* Follow-up question options */}

              {!selectedAnswer && (
                <div className="cc-cc-followups">

                  {selectedTopic.options.map((option) => (
                    <button
                      key={option.text}
                      type="button"
                      className="cc-cc-option"
                      onClick={() => handleAnswer(option)}
                    >
                      <span>{option.text}</span>
                      <FiChevronRight />
                    </button>
                  ))}

                </div>
              )}

              {/* Final response */}

              {selectedAnswer && (
                <>

                  <div className="cc-cc-message user">
                    <div className="cc-cc-bubble">
                      {selectedAnswer.text}
                    </div>
                  </div>

                  <div className="cc-cc-message bot">
                    <div className="cc-cc-bubble">
                      {selectedAnswer.reply}
                    </div>
                  </div>

                  {/* Recommended activities */}

                  <div className="cc-cc-recommendations">

                    {selectedAnswer.activities.map((activity) => (
                      <button
                        key={activity.label}
                        type="button"
                        className="cc-cc-recommendation"
                        onClick={() => handleActivity(activity)}
                      >
                        {activity.label} →
                      </button>
                    ))}

                  </div>

                  <button
                    type="button"
                    className="cc-cc-another"
                    onClick={handleRestart}
                  >
                    Talk about something else
                  </button>

                </>
              )}

            </div>

          </section>
        )}

        <p className="cc-cc-disclaimer">
          A guided conversation for everyday wellbeing,
          not your professional counsellor but your companion that understand you. 
        </p>

      </div>

      {/* Bottom navigation */}

      <div className="cc-cc-bottom">

        <button
          type="button"
          className="cc-cc-hobbies"
          onClick={() =>
            handleActivity({
              label: "Explore Hobbies",
              path: "/hobbies",
            })
          }
        >
          Explore Hobbies →
        </button>

        <button
          type="button"
          className="cc-cc-finish"
          onClick={handleFinish}
        >
          Continue →
        </button>

      </div>

    </main>
  );
}

export default CalmCompanion;
