import { updateProfile } from "../services/profile";
import "./Profile.css";
import { useState, useMemo, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { apiRequest } from "../services/api";
import { getSession } from "../services/auth";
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

export default function Profile() {
  const auth = getSession();
  const guest = auth?.mode === "guest";
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (guest) return;
    let active = true;
    setError("");
    setData(null);
    Promise.all([
      apiRequest("/api/users/me"),
      apiRequest("/api/moods/mine"),
      apiRequest("/api/activities/mine"),
      apiRequest("/api/kindness/mine"),
      apiRequest("/api/sessions/mine"),
    ]).then(([account, moods, activities, kindness, sessions]) => {
      if (active) setData({
        user: account.user || account,
        moods: moods.moods || [],
        activities: activities.activities || [],
        kindness: kindness.kindness || [],
        sessions: sessions.sessions || [],
      });
    }).catch(err => {
      if (active) setError(err.message || "Unable to load your journey.");
    });
    return () => { active = false; };
  }, [guest, auth?.user?.id, auth?.user?._id, attempt]);

  if (!guest && !data) return (
    <main className="cc-profile-page">
      <section className="cc-profile-card" aria-live="polite">
        <h2>{error ? "Unable to load your journey" : "Loading your wellness journey…"}</h2>
        {error && <><p role="alert">{error}</p><button className="cc-profile-primary" onClick={() => setAttempt(n => n + 1)}>Try again</button></>}
      </section>
    </main>
  );
  return <ProfileDashboard
    key={data?.user?._id || data?.user?.id || "guest"}
    user={guest ? null : data.user}
    moodEntries={guest ? [] : data.moods}
    checkIns={guest ? [] : data.moods}
    activityHistory={guest ? [] : data.activities}
    kindnessHistory={guest ? [] : data.kindness}
    sessions={guest ? [] : data.sessions}
    onUpdateProfile={guest ? undefined : updateProfile}
  />;
}

const moodColors = { Happy: "#69b89b", Sad: "#819bc7", Stressed: "#d9a45e", Lonely: "#a99acb", Angry: "#d78e83", "Not Sure": "#a6b5b0" };

function MoodChart({ data }) {
  const moods = Object.keys(moodColors);
  const max = Math.max(1, ...data.map(row => moods.reduce((sum, mood) => sum + row[mood], 0)));
  const step = Math.max(1, Math.ceil(max / 5));
  const ceiling = Math.ceil(max / step) * step;
  const width = 720, left = 40, top = 12, height = 175;
  const slot = (width - left - 12) / data.length;
  const barWidth = Math.min(34, slot * 0.7);
  return (
    <div className="cc-mood-svg-wrap">
      <svg viewBox="0 0 720 220" role="img" aria-label="Daily emotional check-in counts" className="cc-mood-svg">
        {Array.from({ length: ceiling / step + 1 }, (_, i) => {
          const value = i * step;
          const y = top + height - value / ceiling * height;
          return <g key={value}><line x1={left} x2={width - 12} y1={y} y2={y} stroke="#e4eee9" strokeDasharray="4 4" /><text x={left - 8} y={y + 4} textAnchor="end" fontSize="12" fill="#58766b">{value}</text></g>;
        })}
        {data.map((row, i) => {
          let cumulative = 0;
          const x = left + slot * (i + 0.5);
          return <g key={row.fullDate}>
            {moods.map(mood => {
              const count = row[mood];
              cumulative += count;
              return count > 0 ? <rect key={mood} x={x - barWidth / 2} y={top + height - cumulative / ceiling * height} width={barWidth} height={count / ceiling * height} fill={moodColors[mood]}><title>{row.fullDate}: {mood} — {count}</title></rect> : null;
            })}
            {(data.length <= 7 || i % 5 === 0 || i === data.length - 1) && <text x={x} y={top + height + 19} textAnchor="middle" fontSize="11" fill="#58766b">{row.day}</text>}
          </g>;
        })}
      </svg>
      <div className="cc-mood-legend">{moods.map(mood => <span key={mood}><i style={{ backgroundColor: moodColors[mood] }} />{mood}</span>)}</div>
      <p className="cc-mood-count">{data.reduce((sum, row) => sum + moods.reduce((n, mood) => n + row[mood], 0), 0)} check-ins in this period</p>
    </div>
  );
}

function ProfileDashboard({
  user,
  moodEntries,
  checkIns,
  activityHistory,
  kindnessHistory,
  onUpdateProfile,
  sessions,
}) {
  const navigate = useNavigate();

  const [preferences, setPreferences] = useState(() => ({
  goals: Array.isArray(user?.goals)
    ? user.goals
    : defaultGoals,

  interests: Array.isArray(user?.interests)
    ? user.interests
    : [],
}));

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

  const saveLock = useRef(false);
  const [preferenceError, setPreferenceError] = useState("");

  const updatePreferences = async (changes) => {
    if (saveLock.current) return false;
    saveLock.current = true;
    setSavingProfile(true);
    setPreferenceError("");
    try {
      if (!user) {
        setPreferences(previous => ({ ...previous, ...changes }));
      } else {
        const saved = await updateProfile(changes);
        for (const field of Object.keys(changes)) {
          if (!Array.isArray(saved?.[field]) ||
              JSON.stringify(saved[field]) !== JSON.stringify(changes[field])) {
            // Compare normalized goal fields rather than MongoDB metadata.
            const normalize = values => values?.map(({ id, title, icon, completed }) => ({ id, title, icon, completed }));
            if (field !== "goals" || !Array.isArray(saved?.goals) ||
                JSON.stringify(normalize(saved.goals)) !== JSON.stringify(normalize(changes.goals))) {
              throw new Error("The server did not return the saved preferences. Check the backend version.");
            }
          }
        }
        setPreferences(previous => ({ ...previous,
          goals: Array.isArray(saved.goals) ? saved.goals : previous.goals,
          interests: Array.isArray(saved.interests) ? saved.interests : previous.interests,
        }));
      }
      return true;
    } catch (error) {
      setPreferenceError(error.message || "Unable to save preferences.");
      return false;
    } finally {
      saveLock.current = false;
      setSavingProfile(false);
    }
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
      label: "Kindness Actions",
      value: kindnessHistory.length,
      icon: FiActivity,
      color: "peach",
    },
  ];

  // Count categorical check-ins by local calendar day.
  const chartData = useMemo(() => {
    return Array.from({ length: period }, (_, i) => {
      const date = new Date();
      date.setDate(date.getDate() - (period - 1 - i));
      const row = { day: date.toLocaleDateString("en-US", period === 7 ? { weekday: "short" } : { month: "short", day: "numeric" }), fullDate: date.toLocaleDateString() };
      Object.keys(moodColors).forEach(m => { row[m] = 0; });
      moodEntries.forEach(entry => {
        const mood = entry.mood === "Exam Stress" ? "Stressed" : entry.mood;
        if (Object.hasOwn(moodColors, mood) && new Date(entry.createdAt || entry.date).toDateString() === date.toDateString()) row[mood]++;
      });
      return row;
    });
  }, [moodEntries, period]);
  const hasMoodData = chartData.some(row => Object.keys(moodColors).some(m => row[m] > 0));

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

  const toggleGoal = async (id) => {
    await updatePreferences({
      goals: goals.map((goal) =>
        goal.id === id
          ? { ...goal, completed: !goal.completed }
          : goal
      ),
    });
  };

  const openAddGoal = () => {
    setPreferenceError("");
    setEditingGoal(null);
    setGoalInput("");
    setModal("goal");
  };

  const openEditGoal = (goal) => {
    setPreferenceError("");
    setEditingGoal(goal.id);
    setGoalInput(goal.title);
    setModal("goal");
  };

  const handleSaveGoal = async (event) => {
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

    if (!(await updatePreferences({ goals: updatedGoals }))) return;

    setModal(null);
    setGoalInput("");
    setEditingGoal(null);
  };

  const deleteGoal = async (id) => {
    if (!window.confirm("Remove this wellness goal?")) {
      return;
    }

    await updatePreferences({
      goals: goals.filter((goal) => goal.id !== id),
    });
  };

  // Interest functionality

  const openInterests = () => {
    setPreferenceError("");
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

  const saveInterests = async () => {
    if (!(await updatePreferences({ interests: selectedInterests }))) return;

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

    if (saveLock.current) return;
    saveLock.current = true;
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
        const saved = await onUpdateProfile({ name });
        if (saved?.name !== name) throw new Error("Server did not confirm the name update.");
      }

      setProfileName(name);
      setModal(null);
    } catch (error) {
      setProfileError(error.message || "Unable to update your profile.");
    } finally {
      saveLock.current = false;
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
          disabled={!onUpdateProfile || savingProfile}
          aria-label="Edit profile"
        >

          <div className="cc-profile-avatar">
            {initials || <FiUser />}
          </div>

          <div className="cc-profile-account-info">
            <strong>{profileName}</strong>
            <span>{user ? "Account" : "Guest mode"}</span>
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

              <MoodChart data={chartData} />

            </div>

          ) : (

            <div className="cc-profile-empty cc-profile-mood-empty">
              <h3>Every journey starts somewhere.</h3>
              <p>No emotional check-ins recorded in this date range.</p>
            </div>

          )}

        </article>


      <article className="cc-profile-card cc-profile-session-card">
        <div className="cc-profile-card-heading"><h2><FiCheckCircle /> Completed Wellness Journeys</h2><strong>{sessions.length}</strong></div>
        {sessions.length ? <div className="cc-profile-activity-list">{sessions.slice(0, 3).map((session, index) => <div className="cc-profile-activity" key={session._id || index}><div className="cc-profile-activity-info"><h3>{session.mood || "Wellness journey"}</h3><span>{formatDate(session.completedAt)} · {({ worse: "Worse", same: "About the Same", better: "Better", "much-better": "Much Better" })[session.feeling] || "Reflection skipped"}</span></div><FiCheckCircle className="cc-profile-completed-icon" /></div>)}</div> : <p>No saved wellness journeys yet.</p>}
      </article>
      {preferenceError && !modal && <p role="alert" className="cc-profile-error">{preferenceError}</p>}
      {savingProfile && !modal && <p role="status">Saving changes…</p>}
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
                    disabled={savingProfile}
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
                    disabled={savingProfile}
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
                    disabled={savingProfile}
                  >
                    <FiEdit2 />
                  </button>

                  <button
                    type="button"
                    className="cc-profile-icon-button delete"
                    aria-label={`Delete ${goal.title}`}
                    onClick={() => deleteGoal(goal.id)}
                    disabled={savingProfile}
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
                      {activity.activity || activity.name || activity.title}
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
                disabled={savingProfile}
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
                disabled={savingProfile}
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

            {modal !== "profile" && preferenceError && <p role="alert" className="cc-profile-error">{preferenceError}</p>}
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
                    disabled={savingProfile}
                  maxLength={100}
                  required
                  autoFocus
                />

                <div className="cc-profile-modal-actions">

                  <button
                    type="button"
                    className="cc-profile-outline"
                    onClick={() => setModal(null)}
                    disabled={savingProfile}
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="cc-profile-primary"
                    disabled={savingProfile || !goalInput.trim()}
                  >
                    {savingProfile ? "Saving…" : "Save Goal"}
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
                      disabled={savingProfile}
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
                    disabled={savingProfile}
                  >
                    Cancel
                  </button>

                  <button
                    type="button"
                    className="cc-profile-primary"
                    onClick={saveInterests}
                    disabled={savingProfile}
                  >
                    {savingProfile ? "Saving…" : "Save Interests"}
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
                    disabled={savingProfile}
                  maxLength={80}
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