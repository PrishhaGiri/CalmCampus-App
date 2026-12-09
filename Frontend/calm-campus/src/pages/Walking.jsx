import { useEffect, useRef, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { FiPlay, FiPause, FiRefreshCw } from "react-icons/fi";
import walkingImage from "../assets/walk-sunset.jpg";
import useActivityTracking from "../hooks/useActivityTracking";
const durations = [5, 10, 15];
function formatTime(seconds) {
  return `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;
}
export default function Walking() {
  const navigate = useNavigate();
  const location = useLocation();
  const mood = location.state?.mood || null;
  const { completeActivity, getActivityState, saving, error } = useActivityTracking(location.state || {});
  const [duration, setDuration] = useState(10);
  const [remaining, setRemaining] = useState(600);
  const [status, setStatus] = useState("idle");
  const endTimeRef = useRef(null);
  useEffect(() => {
    if (status !== "running") return;
    const updateTimer = () => {
      if (endTimeRef.current === null) return;
      const secondsLeft = Math.max(0, Math.ceil((endTimeRef.current - Date.now()) / 1000));
      setRemaining(secondsLeft);
      if (!secondsLeft) { endTimeRef.current = null; setStatus("finished"); }
    };
    updateTimer();
    const interval = setInterval(updateTimer, 250);
    return () => clearInterval(interval);
  }, [status]);
  const handleDuration = minutes => { if (status !== "idle") return; setDuration(minutes); setRemaining(minutes * 60); };
  const handleStart = () => { if (remaining <= 0) return; endTimeRef.current = Date.now() + remaining * 1000; setStatus("running"); };
  const handlePause = () => {
    if (status !== "running" || endTimeRef.current === null) return;
    const left = Math.max(0, Math.ceil((endTimeRef.current - Date.now()) / 1000));
    setRemaining(left); endTimeRef.current = null; setStatus(left === 0 ? "finished" : "paused");
  };
  const handleReset = () => { if (saving || error) return; endTimeRef.current = null; setRemaining(duration * 60); setStatus("idle"); };
  useEffect(() => { if (status === "finished") completeActivity("Go for a Walk", duration * 60); }, [status]);
  const handleContinue = async (route, back = false) => {
    if (saving) return;
    if ((status === "running" || status === "paused") && !window.confirm("Leave this walking session?")) return;
    if (status === "finished" && !(await completeActivity("Go for a Walk", duration * 60))) return;
    navigate(route, { state: getActivityState({ mood, walkingDurationSeconds: status === "finished" ? duration * 60 : 0, ...(back ? {} : { from: "/walking" }) }) });
  };
  const statusText = { idle: "Ready when you are", running: "Enjoy your walk", paused: "Walk paused", finished: "Walk completed! 💚" };
  return <main className="cc-nature-walk">
    <button type="button" className="cc-nature-walk-back" onClick={() => handleContinue(location.state?.from || "/lonely", true)}>← Back</button>
    <header className="cc-nature-walk-heading"><h1>Take a Little Walk</h1><p>Give yourself a moment away from everything.</p></header>
    <div className="cc-nature-walk-content">
      <div className="cc-nature-walk-banner"><img src={walkingImage} alt="A person enjoying a golden mountain sunset" /></div>
      <section className="cc-nature-walk-card">
        <div className="cc-nature-walk-session">
          <div className="cc-nature-walk-settings"><h2>Walking session</h2><p>Choose your walking time</p>
            <div className="cc-nature-walk-durations" role="group" aria-label="Walking duration">
              {durations.map(minutes => <button key={minutes} type="button" disabled={status !== "idle"} aria-pressed={duration === minutes} className={`cc-nature-walk-duration ${duration === minutes ? "active" : ""}`} onClick={() => handleDuration(minutes)}>{minutes} min</button>)}
            </div>
          </div>
          <div className="cc-nature-walk-timer"><span className="cc-nature-walk-time" role="timer">{formatTime(remaining)}</span><span className="cc-nature-walk-status" role="status">{statusText[status]}</span></div>
        </div>
        <div className="cc-nature-walk-controls">
          {(status === "idle" || status === "paused") && <button type="button" className="cc-nature-walk-start" onClick={handleStart}><FiPlay />{status === "paused" ? "Resume" : "Start Walking"}</button>}
          {status === "running" && <button type="button" className="cc-nature-walk-start" onClick={handlePause}><FiPause /> Pause</button>}
          {status !== "idle" && <button type="button" className="cc-nature-walk-reset" disabled={saving || Boolean(error)} onClick={handleReset}><FiRefreshCw /> Reset</button>}
        </div>
      </section>
      <p className="cc-nature-walk-note">{status === "finished" ? "Well done! You took some time for yourself." : "Walk somewhere safe and comfortable, at your own pace."}</p>
    </div>
    {error && <p className="auth-error" role="alert">{error}</p>}
    <div className="cc-nature-walk-bottom"><button type="button" className="cc-nature-walk-hobbies" disabled={saving} onClick={() => handleContinue("/hobbies")}>Explore Hobbies →</button><button type="button" className="cc-nature-walk-finish" disabled={saving} onClick={() => handleContinue("/kindness-ripple")}>{saving ? "Saving..." : "Continue →"}</button></div>
  </main>;
}


