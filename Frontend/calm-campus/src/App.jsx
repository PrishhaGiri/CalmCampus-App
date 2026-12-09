
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  Outlet,
} from "react-router-dom";

// Components

import Login from "./components/Login";
import Signup from "./components/Signup";
import Sidebar from "./components/Sidebar";

// Pages

import EmotionCheckIn from "./pages/EmotionCheckIN";
import StressRelief from "./pages/StressRelief";
import Hobbies from "./pages/Hobbies";
import Reflection from "./pages/Reflection";
import Lonely from "./pages/Lonely";
import TalkToSomeone from "./pages/TalkToSomeone";
import CalmCompanion from "./pages/CalmCompanion";
import Walking from "./pages/Walking";
import Sad from "./pages/Sad";
import VentingJournal from "./pages/VentingJournal";
import CoffeeBreak from "./pages/CoffeeBreak";
import Happy from "./pages/Happy";
import Dance from "./pages/Dance";
import GratitudeJournal from "./pages/GratitudeJournal";
import Angry from "./pages/Angry";
import Profile from "./pages/Profile";
import KindnessRipple from "./pages/KindnessRipple";
import NotificationBell from "./components/NotificationBell";

import { isAuthenticated } from "./services/auth";

// Protected Route

function ProtectedRoute() {
  if (!isAuthenticated()) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}

// Main Application Layout

function MainLayout() {
  return (
    <div className="cc-app-layout cc-sidebar-layout">
      <Sidebar />

      <div className="cc-main-content">
        <NotificationBell />
        <Outlet />
      </div>
    </div>
  );
}

// Application Routes

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Public Routes */}

        <Route
          path="/"
          element={<Navigate to="/login" replace />}
        />

        <Route path="/login" element={<Login />} />

        <Route path="/signup" element={<Signup />} />

        {/* Protected Routes */}

        <Route element={<ProtectedRoute />}>

          <Route element={<MainLayout />}>

            {/* Emotion Check-In */}

            <Route
              path="/checkin"
              element={<EmotionCheckIn />}
            />

            {/* Stress */}

            <Route
              path="/stress-relief"
              element={<StressRelief />}
            />

            {/* Loneliness */}

            <Route
              path="/lonely"
              element={<Lonely />}
            />

            <Route
              path="/talk-to-someone"
              element={<TalkToSomeone />}
            />

            <Route
              path="/calm-companion"
              element={<CalmCompanion />}
            />

            <Route
              path="/walking"
              element={<Walking />}
            />

            {/* Sadness */}

            <Route
              path="/sad"
              element={<Sad />}
            />

            <Route
              path="/venting-journal"
              element={<VentingJournal />}
            />

            <Route
              path="/coffee-break"
              element={<CoffeeBreak />}
            />

            {/* Happiness */}

            <Route
              path="/happy"
              element={<Happy />}
            />

            <Route
              path="/dance"
              element={<Dance />}
            />

            <Route
              path="/gratitude-journal"
              element={<GratitudeJournal />}
            />

            {/* Anger */}

            <Route
              path="/angry"
              element={<Angry />}
            />

            {/* Explore Hobbies */}

            <Route
              path="/hobbies"
              element={<Hobbies />}
            />

            {/* Kindness Ripple */}

            <Route
              path="/kindness-ripple"
              element={<KindnessRipple />}
            />

            {/* Final Reflection */}

            <Route
              path="/reflection"
              element={<Reflection />}
            />

            {/* User Profile */}

            <Route
              path="/profile"
              element={<Profile />}
            />

          </Route>

        </Route>

        {/* Fallback Route */}

        <Route
          path="*"
          element={<Navigate to="/login" replace />}
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;




