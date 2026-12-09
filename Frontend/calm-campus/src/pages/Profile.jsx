import "./Profile.css";
import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import profileDashboardImage from "../assets/botanical.jpg";

import {
  FiArrowRight,
  FiCalendar,
  FiHeart,
  FiActivity,
  FiTarget,
  FiClock,
  FiTrendingUp,
  FiEdit2,
  FiPlus,
  FiTrash2,
  FiCheckCircle,
  FiX,
  FiUser,
  FiTag,
  FiWind,
  FiSun,
  FiBookOpen,
  FiUsers,
} from "react-icons/fi";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

// Available interests

const availableInterests = [
  "☕ Coffee",
  "💃 Dancing",
  "🧘 Meditation",
  "🚶 Walking",
  "📝 Journaling",
  "🎵 Music",
  "📚 Reading",
  "🌿 Nature",
  "💬 Socializing",
  "🎨 Creativity",
];

// Suggested wellness goals

const defaultGoals = [
  {
    id: "goal-1",
    title: "Manage my stress",
    icon: "stress",
    completed: false,
  },
  {
    id: "goal-2",
    title: "Be more physically active",
    icon: "active",
    completed: false,
  },
  {
    id: "goal-3",
    title: "Spend more time with friends",
    icon: "social",
    completed: false,
  },
  {
    id: "goal-4",
    title: "Build a calm and positive routine",
    icon: "routine",
    completed: false,
  },
];

const goalIcons = {
  stress: FiWind,
  active: FiActivity,
  social: FiUsers,
  routine: FiSun,
};

// Read locally saved preferences

function readPreferences(key, fallback) {
  if (!key) return fallback;

  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch {
    return fallback;
  }
}

// Save preferences locally

function savePreferences(key, value) {
  if (!key) return;

  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Keep the current session usable if storage is unavailable.
  }
}

export default function Profile({
  user = null,
  moodEntries = [],
  checkIns = [],
  activityHistory = [],
  kindnessHistory = [],
  onUpdateProfile,
}) {
  // Reset local state when the signed-in account changes.

  return (
    <ProfileDashboard
      key={user?._id || user?.id || "guest"}
      user={user}
      moodEntries={moodEntries}
      checkIns={checkIns}
      activityHistory={activityHistory}
      kindnessHistory={kindnessHistory}
      onUpdateProfile={onUpdateProfile}
    />
  );
}

function ProfileDashboard({
  user,
  moodEntries,
  checkIns,
  activityHistory,
  kindnessHistory,
  onUpdateProfile,
}) {
  const navigate = useNavigate();

  const userId = user?._id || user?.id;

  const storageKey = userId
    ? `calmcampus-profile-${userId}`
    : null;

  const [preferences, setPreferences] = useState(() =>
    readPreferences(storageKey, {
      goals: defaultGoals,
      interests: [],
    })
  );

  const goals = preferences.goals;
  const interests = preferences.interests;

  const [profileName, setProfileName] = useState(
    user?.name || user?.fullName || "Guest"
  );

  const email = user?.email || "";

  const [period, setPeriod] = useState(7);

  const [modal, setModal] = useState(null);

  const [goalInput, setGoalInput] = useState("");
  const [editingGoal, setEditingGoal] = useState(null);

  const [selectedInterests, setSelectedInterests] =
    useState([]);

  const [draftName, setDraftName] = useState("");
  const [profileError, setProfileError] = useState("");
  const [savingProfile, setSavingProfile] = useState(false);

  const [showAllActivities, setShowAllActivities] =
    useState(false);

  // Save preferences

  const updatePreferences = (nextPreferences) => {
    setPreferences(nextPreferences);
    savePreferences(storageKey, nextPreferences);
  };

  // Profile information

  const firstName = profileName.trim().split(/\s+/)[0];

  const initials = profileName
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((name) => name[0])
    .join("")
    .toUpperCase();

  // Goal progress

  const completedGoals = goals.filter(
    (goal) => goal.completed
  ).length;

  const progress = goals.length
    ? Math.round((completedGoals / goals.length) * 100)
    : 0;

  // Wellness statistics

  const statistics = [
    {
      label: "Mood Check-Ins",
      value: checkIns.length,
      icon: FiCalendar,
      color: "green",
    },
    {
      label: "Activities Completed",
      value: activityHistory.length,
      icon: FiHeart,
      color: "purple",
    },
    {
      label: "Acts of Kindness",
      value: kindnessHistory.length,
      icon: FiActivity,
      color: "peach",
    },
  ];

  // Prepare mood chart using actual diary ratings.
  // Multiple ratings on the same day are averaged.

  const chartData = useMemo(() => {
    const result = [];

    const dateKey = (date) =>
      `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;

    for (let i = period - 1; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);

      const dailyRatings = moodEntries
        .filter((entry) => {
          const entryDate = new Date(
            entry.date || entry.createdAt
          );

          return dateKey(entryDate) === dateKey(date);
        })
        .map((entry) => Number(entry.rating))
        .filter(
          (rating) =>
            Number.isFinite(rating) &&
            rating >= 1 &&
            rating <= 10
        );

      const average = dailyRatings.length
        ? Number(
            (
              dailyRatings.reduce(
                (total, rating) => total + rating,
                0
              ) / dailyRatings.length
            ).toFixed(1)
          )
        : null;

      result.push({
        day: date.toLocaleDateString("en-US", {
          ...(period === 7
            ? { weekday: "short" }
            : { month: "short", day: "numeric" }),
        }),
        fullDate: date.toLocaleDateString(),
        rating: average,
      });
    }

    return result;
  }, [moodEntries, period]);

  const hasMoodData = chartData.some(
    (entry) => entry.rating !== null
  );

  // Recent activity history

  const sortedActivities = [...activityHistory].sort(
    (a, b) =>
      new Date(b.completedAt || b.date) -
      new Date(a.completedAt || a.date)
  );

  const visibleActivities = showAllActivities
    ? sortedActivities
    : sortedActivities.slice(0, 3);

  const formatDate = (value) => {
    if (!value) return "Date unavailable";

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) {
      return "Date unavailable";
    }

    const today = new Date();
    const yesterday = new Date();

    yesterday.setDate(yesterday.getDate() - 1);

    if (date.toDateString() === today.toDateString()) {
      return "Today";
    }

    if (date.toDateString() === yesterday.toDateString()) {
      return "Yesterday";
    }

    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });
  };

  // Goal functionality

  const toggleGoal = (id) => {
    updatePreferences({
      ...preferences,
      goals: goals.map((goal) =>
        goal.id === id
          ? { ...goal, completed: !goal.completed }
          : goal
      ),
    });
  };

  const openAddGoal = () => {
    setEditingGoal(null);
    setGoalInput("");
    setModal("goal");
  };

  const openEditGoal = (goal) => {
    setEditingGoal(goal.id);
    setGoalInput(goal.title);
    setModal("goal");
  };

  const handleSaveGoal = (event) => {
    event.preventDefault();

    const title = goalInput.trim();

    if (!title) return;

    const updatedGoals = editingGoal
      ? goals.map((goal) =>
          goal.id === editingGoal
            ? { ...goal, title }
            : goal
        )
      : [
          ...goals,
          {
            id: crypto.randomUUID(),
            title,
            icon: "routine",
            completed: false,
          },
        ];

    updatePreferences({
      ...preferences,
      goals: updatedGoals,
    });

    setModal(null);
    setGoalInput("");
    setEditingGoal(null);
  };

  const deleteGoal = (id) => {
    if (!window.confirm("Remove this wellness goal?")) {
      return;
    }

    updatePreferences({
      ...preferences,
      goals: goals.filter((goal) => goal.id !== id),
    });
  };

  // Interest functionality

  const openInterests = () => {
    setSelectedInterests([...interests]);
    setModal("interests");
  };

  const toggleInterest = (interest) => {
    setSelectedInterests((previous) =>
      previous.includes(interest)
        ? previous.filter((item) => item !== interest)
        : [...previous, interest]
    );
  };

  const saveInterests = () => {
    updatePreferences({
      ...preferences,
      interests: selectedInterests,
    });

    setModal(null);
  };

  // Edit profile functionality

  const openProfile = () => {
    setDraftName(profileName);
    setProfileError("");
    setModal("profile");
  };

  const saveProfile = async (event) => {
    event.preventDefault();

    const name = draftName.trim();

    if (!name) return;

    setSavingProfile(true);
    setProfileError("");

    try {
      if (user && !onUpdateProfile) {
        setProfileError(
          "Account editing is not connected yet."
        );
        return;
      }

      if (onUpdateProfile) {
        await onUpdateProfile({ name });
      }

      setProfileName(name);
      setModal(null);
    } catch {
      setProfileError(
        "Unable to update your profile. Please try again."
      );
    } finally {
      setSavingProfile(false);
    }
  };

  return (
    <main className="cc-profile-page">

      {/* ==============================
          HEADER
      ============================== */}

      <header className="cc-profile-header">

        <div className="cc-profile-welcome">

          <h1>
            Welcome back, {firstName}!
          </h1>

          <p>
            A little check-in, a little care, and support
            for your campus life.
          </p>

        </div>

        <button
          type="button"
          className="cc-profile-account"
          onClick={openProfile}
          aria-label="Edit profile"
        >

          <div className="cc-profile-avatar">
            {initials || <FiUser />}
          </div>

          <div className="cc-profile-account-info">
            <strong>{profileName}</strong>
            <span>Edit Profile</span>
          </div>

          <FiEdit2 size={15} />

        </button>

      </header>

      {/* Welcome and Mood Overview */}
      <section className="cc-profile-top-grid">
      <div className="cc-profile-banner">

  <img
    src={profileDashboardImage}
    alt="White blossoms and green leaves"
    className="cc-profile-banner-image"
  />

  <div className="cc-profile-banner-content">

    <span className="cc-profile-banner-eyebrow">YOUR DAILY MOMENT</span>
    <h2>Bloom at your own pace.</h2>

    <p>
      Take a little time for yourself today.
    </p>

    <button
      type="button"
      className="cc-profile-primary"
      onClick={() => navigate("/checkin")}
    >
      Begin a Check-In
      <FiArrowRight />
    </button>

  </div>

</div>

      </section>

      {/* ==============================
          WELLNESS STATISTICS
      ============================== */}

      <section
        className="cc-profile-stats"
        aria-label="Wellness statistics"
      >

        {statistics.map((stat) => {

          const Icon = stat.icon;

          return (

            <article
              className={`cc-profile-stat ${stat.color}`}
              key={stat.label}
            >

              <div className="cc-profile-stat-icon">
                <Icon />
              </div>

              <div>
                <h2>{stat.value}</h2>
                <p>{stat.label}</p>
              </div>

            </article>

          );

        })}

      </section>

        {/* Mood Chart */}

        <article className="cc-profile-card cc-profile-mood-card">

          <div className="cc-profile-card-heading">

            <h2>
              <FiTrendingUp />
              Your Mood Journey
            </h2>

            <select
              className="cc-profile-select"
              value={period}
              onChange={(event) =>
                setPeriod(Number(event.target.value))
              }
              aria-label="Mood history period"
            >
              <option value={7}>Last 7 Days</option>
              <option value={30}>Last 30 Days</option>
            </select>

          </div>

          {hasMoodData ? (

            <div className="cc-profile-chart">

              <ResponsiveContainer
                width="100%"
                height="100%"
              >

                <AreaChart
                  data={chartData}
                  margin={{
                    top: 10,
                    right: 10,
                    left: -22,
                    bottom: 0,
                  }}
                >

                  <defs>
                    <linearGradient
                      id="profileMoodGradient"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop
                        offset="0%"
                        stopColor="#0aa497"
                        stopOpacity={0.28}
                      />
                      <stop
                        offset="100%"
                        stopColor="#0aa497"
                        stopOpacity={0.02}
                      />
                    </linearGradient>
                  </defs>

                  <CartesianGrid
                    stroke="#e4eee9"
                    strokeDasharray="4 4"
                    vertical={false}
                  />

                  <XAxis
                    dataKey="day"
                    tick={{ fontSize: 11 }}
                    tickLine={false}
                    axisLine={false}
                    minTickGap={20}
                  />

                  <YAxis
                    domain={[1, 10]}
                    ticks={[1, 3, 5, 7, 10]}
                    tick={{ fontSize: 11 }}
                    tickLine={false}
                    axisLine={false}
                  />

                  <Tooltip
                    formatter={(value) => [
                      `${value}/10`,
                      "Average mood rating",
                    ]}
                    labelFormatter={(_, payload) =>
                      payload?.[0]?.payload?.fullDate || ""
                    }
                  />

                  <Area
                    type="linear"
                    dataKey="rating"
                    stroke="#008578"
                    strokeWidth={2.5}
                    fill="url(#profileMoodGradient)"
                    connectNulls={false}
                    dot={{
                      r: 3,
                      fill: "#ffffff",
                      stroke: "#008578",
                      strokeWidth: 2,
                    }}
                    activeDot={{ r: 5 }}
                  />

                </AreaChart>

              </ResponsiveContainer>

            </div>

          ) : (

            <div className="cc-profile-empty cc-profile-mood-empty">
              <h3>Every journey starts somewhere.</h3>
              <p>Your mood ratings will appear here when recorded.</p>
            </div>

          )}

        </article>


      {/* Goals and Recent Activities */}
      <section className="cc-profile-middle-grid">
        {/* Personal Goals */}

        <article className="cc-profile-card">

          <div className="cc-profile-card-heading">

            <h2>
              <FiTarget />
              My Goals
            </h2>

            <button
              type="button"
              className="cc-profile-text-button"
              onClick={openAddGoal}
            >
              <FiPlus />
              Add Goal
            </button>

          </div>

          <div className="cc-profile-goal-list">

            {goals.length === 0 && (
              <div className="cc-profile-empty">
                <FiTarget />
                <p>
                  Add a small goal that matters to you.
                </p>
              </div>
            )}

            {goals.map((goal) => {

              const Icon =
                goalIcons[goal.icon] || FiTarget;

              return (

                <div
                  className={`cc-profile-goal ${
                    goal.completed ? "completed" : ""
                  }`}
                  key={goal.id}
                >

                  <input
                    type="checkbox"
                    checked={goal.completed}
                    onChange={() => toggleGoal(goal.id)}
                    aria-label={`Complete ${goal.title}`}
                  />

                  <Icon className="cc-profile-goal-icon" />

                  <span className="cc-profile-goal-title">
                    {goal.title}
                  </span>

                  <button
                    type="button"
                    className="cc-profile-icon-button"
                    aria-label={`Edit ${goal.title}`}
                    onClick={() => openEditGoal(goal)}
                  >
                    <FiEdit2 />
                  </button>

                  <button
                    type="button"
                    className="cc-profile-icon-button delete"
                    aria-label={`Delete ${goal.title}`}
                    onClick={() => deleteGoal(goal.id)}
                  >
                    <FiTrash2 />
                  </button>

                </div>

              );

            })}

          </div>

          <p className="cc-profile-small-note">
            Your goals are personal. There is no deadline
            for feeling better.
          </p>

        </article>

        {/* Recent Activities */}

        <article className="cc-profile-card">

          <div className="cc-profile-card-heading">

            <h2>
              <FiClock />
              Recent Activities
            </h2>

            {activityHistory.length > 3 && (

              <button
                type="button"
                className="cc-profile-text-button"
                onClick={() =>
                  setShowAllActivities((previous) => !previous)
                }
              >
                {showAllActivities ? "Show Less" : "View All"}
                <FiArrowRight />
              </button>

            )}

          </div>

          {visibleActivities.length > 0 ? (

            <div className="cc-profile-activity-list">

              {visibleActivities.map((activity, index) => (

                <div
                  className="cc-profile-activity"
                  key={activity._id || activity.id || index}
                >

                  <div className="cc-profile-activity-icon">
                    <FiActivity />
                  </div>

                  <div className="cc-profile-activity-info">

                    <h3>
                      {activity.name || activity.title}
                    </h3>

                    <span>
                      {formatDate(
                        activity.completedAt || activity.date
                      )}
                    </span>

                  </div>

                  <FiCheckCircle
                    className="cc-profile-completed-icon"
                  />

                </div>

              ))}

            </div>

          ) : (

            <div className="cc-profile-empty">

              <div className="cc-profile-empty-icon">
                <FiHeart />
              </div>

              <p>
                Your completed wellness activities
                will appear here.
              </p>

              <button
                type="button"
                className="cc-profile-text-button"
                onClick={() => navigate("/hobbies")}
              >
                Explore Activities
                <FiArrowRight />
              </button>

            </div>

          )}

        </article>

      </section>

      {/* Interests and Progress */}
      <section className="cc-profile-bottom-grid">
        {/* Interests */}

        <article className="cc-profile-card">

          <div className="cc-profile-card-heading">

            <h2>
              <FiTag />
              My Interests
            </h2>

            <button
              type="button"
              className="cc-profile-text-button"
              onClick={openInterests}
            >
              <FiEdit2 />
              Edit Interests
            </button>

          </div>

          <p className="cc-profile-interest-description">
            Make your wellness journey feel more like you.
          </p>

          {interests.length > 0 ? (

            <div className="cc-profile-interest-list">

              {interests.map((interest) => (
                <span
                  className="cc-profile-interest"
                  key={interest}
                >
                  {interest}
                </span>
              ))}

            </div>

          ) : (

            <div className="cc-profile-empty">

              <p>
                Choose the activities and hobbies
                that you enjoy.
              </p>

              <button
                type="button"
                className="cc-profile-outline"
                onClick={openInterests}
              >
                <FiPlus />
                Add Interests
              </button>

            </div>

          )}

        </article>

        <div className="cc-profile-card cc-profile-progress">

          <h2>
            <FiTrendingUp />
            Your Progress
          </h2>

          <p>
            {completedGoals} of {goals.length} goals completed
          </p>

          <div className="cc-profile-progress-row">

            <div
              className="cc-profile-progress-track"
              role="progressbar"
              aria-label="Personal goals completed"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={progress}
            >

              <div
                className="cc-profile-progress-fill"
                style={{ width: `${progress}%` }}
              />

            </div>

            <strong>{progress}%</strong>

          </div>

          <span className="cc-profile-progress-note">
            Take things at your own pace.
          </span>

        </div>

      </section>

      {/* ==============================
          FOOTER
      ============================== */}

      <footer className="cc-profile-footer">

        <FiHeart />

        <p>
          Every emotion is valid. Every small step matters.
        </p>

      </footer>

      {/* ==============================
          MODALS
      ============================== */}

      {modal && (

        <div
          className="cc-profile-modal-overlay"
          onClick={() => {
            if (!savingProfile) setModal(null);
          }}
          onKeyDown={(event) => {
            if (
              event.key === "Escape" &&
              !savingProfile
            ) {
              setModal(null);
            }
          }}
        >

          <section
            className="cc-profile-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="profile-modal-title"
            onClick={(event) => event.stopPropagation()}
          >

            <button
              type="button"
              className="cc-profile-modal-close"
              aria-label="Close dialog"
              onClick={() => setModal(null)}
              disabled={savingProfile}
            >
              <FiX />
            </button>

            {/* Add or Edit Goal */}

            {modal === "goal" && (

              <form onSubmit={handleSaveGoal}>

                <h2 id="profile-modal-title">
                  {editingGoal ? "Edit Goal" : "Add a Goal"}
                </h2>

                <p>
                  Choose a small, meaningful goal
                  for your well-being.
                </p>

                <label htmlFor="profile-goal-input">
                  Your wellness goal
                </label>

                <input
                  id="profile-goal-input"
                  className="cc-profile-input"
                  type="text"
                  placeholder="e.g. Take a walk three times a week"
                  value={goalInput}
                  onChange={(event) =>
                    setGoalInput(event.target.value)
                  }
                  maxLength={100}
                  required
                  autoFocus
                />

                <div className="cc-profile-modal-actions">

                  <button
                    type="button"
                    className="cc-profile-outline"
                    onClick={() => setModal(null)}
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="cc-profile-primary"
                    disabled={!goalInput.trim()}
                  >
                    Save Goal
                    <FiCheckCircle />
                  </button>

                </div>

              </form>

            )}

            {/* Edit Interests */}

            {modal === "interests" && (

              <>

                <h2 id="profile-modal-title">
                  What do you enjoy doing?
                </h2>

                <p>
                  Select the interests that make
                  you feel good.
                </p>

                <div className="cc-profile-interest-options">

                  {availableInterests.map((interest) => (

                    <button
                      type="button"
                      key={interest}
                      className={`cc-profile-interest-option ${
                        selectedInterests.includes(interest)
                          ? "selected"
                          : ""
                      }`}
                      aria-pressed={
                        selectedInterests.includes(interest)
                      }
                      onClick={() =>
                        toggleInterest(interest)
                      }
                    >

                      {interest}

                      {selectedInterests.includes(interest) && (
                        <FiCheckCircle />
                      )}

                    </button>

                  ))}

                </div>

                <div className="cc-profile-modal-actions">

                  <button
                    type="button"
                    className="cc-profile-outline"
                    onClick={() => setModal(null)}
                  >
                    Cancel
                  </button>

                  <button
                    type="button"
                    className="cc-profile-primary"
                    onClick={saveInterests}
                  >
                    Save Interests
                    <FiCheckCircle />
                  </button>

                </div>

              </>

            )}

            {/* Edit Profile */}

            {modal === "profile" && (

              <form onSubmit={saveProfile}>

                <h2 id="profile-modal-title">
                  Edit Profile
                </h2>

                <p>
                  Personalize your CalmCampus account.
                </p>

                <label htmlFor="profile-name">
                  Full Name
                </label>

                <input
                  id="profile-name"
                  className="cc-profile-input"
                  value={draftName}
                  onChange={(event) =>
                    setDraftName(event.target.value)
                  }
                  maxLength={60}
                  required
                  autoFocus
                />

                {email && (

                  <>

                    <label htmlFor="profile-email">
                      Email Address
                    </label>

                    <input
                      id="profile-email"
                      className="cc-profile-input"
                      type="email"
                      value={email}
                      readOnly
                    />

                  </>

                )}

                {profileError && (
                  <p role="alert" className="cc-profile-error">
                    {profileError}
                  </p>
                )}

                <div className="cc-profile-modal-actions">

                  <button
                    type="button"
                    className="cc-profile-outline"
                    disabled={savingProfile}
                    onClick={() => setModal(null)}
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="cc-profile-primary"
                    disabled={
                      savingProfile || !draftName.trim()
                    }
                  >
                    {savingProfile
                      ? "Saving..."
                      : "Save Changes"}
                  </button>

                </div>

              </form>

            )}

          </section>

        </div>

      )}

    </main>
  );
}