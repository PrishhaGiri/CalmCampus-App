import React, { useState, useId, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "./KindnessRipple.css";
import PayItForward from "../components/PayItForward";

export default function KindnessRipple() {
  const navigate = useNavigate();
  const location = useLocation();
  const [stage, setStage] = useState("ready");
  const [showPayItForward, setShowPayItForward] = useState(false);
  const uid = useId();
  const rings = [52, 66, 80, 94, 108, 122, 136, 150, 162];

  useEffect(() => {
    if (stage !== "playing") return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = setTimeout(() => setStage("complete"), reduced ? 0 : 5260);
    return () => clearTimeout(timer);
  }, [stage]);

  const handleBack = () => {
    const allowed = ["/checkin", "/hobbies", "/profile", "/sad", "/angry", "/happy", "/lonely", "/walking", "/dance", "/stress-relief", "/calm-companion", "/talk-to-someone", "/coffee-break", "/venting-journal", "/gratitude-journal"];
    const from = location.state?.from;
    if (allowed.includes(from)) {
      // Return through history when available to preserve the original entry.
      if (window.history.state?.idx > 0) navigate(-1);
      else navigate(from, { state: { ...location.state, from: undefined }, replace: true });
    } else if (window.history.state?.idx > 0) {
      navigate(-1);
    } else {
      navigate("/checkin", { replace: true });
    }
  };

  const handleContinueToReflection = (kindnessDetails = {}) => {
    setShowPayItForward(false);
    navigate("/reflection", { state: { ...location.state, ...kindnessDetails } });
  };

  return (
    <div className="kr-page">
      <button type="button" className="kr-back-btn" onClick={handleBack}>← Back</button>
      <div className="kr-container">
        <header className="kr-header">
          <span className="kr-eyebrow">CALMCAMPUS · KINDNESS RIPPLE</span>
          <h1>It begins with you.</h1>
          <p>A single drop of kindness can travel further than you imagine.</p>
        </header>
        <div className={`kr-water ${stage === "playing" ? "kr-active" : ""}`}>
          <svg viewBox="0 0 400 390" role="img" aria-label="Water ripples spreading from self-care to a kinder community">
            <defs>
              <radialGradient id={`${uid}-lake`}>
                <stop stopColor="#a2d7be" />
                <stop offset=".48" stopColor="#c4e7d3" />
                <stop offset=".85" stopColor="#e1f2e8" />
                <stop offset="1" stopColor="#edf8f1" />
              </radialGradient>
              <linearGradient id={`${uid}-drop`} x1="0" y1="0" x2="1" y2="1">
                <stop stopColor="#e6fff7" />
                <stop offset=".45" stopColor="#7acdbb" />
                <stop offset="1" stopColor="#258e80" />
              </linearGradient>
              <radialGradient id={`${uid}-heart`}>
                <stop stopColor="#20a99a" />
                <stop offset="1" stopColor="#008578" />
              </radialGradient>
              <radialGradient id={`${uid}-refraction`}>
                <stop offset="0" stopColor="#fff" stopOpacity="0" />
                <stop offset=".87" stopColor="#fff" stopOpacity="0" />
                <stop offset=".94" stopColor="#fff" stopOpacity=".8" />
                <stop offset=".97" stopColor="#478f78" stopOpacity=".4" />
                <stop offset="1" stopColor="#fff" stopOpacity="0" />
              </radialGradient>
            </defs>
            <circle cx="200" cy="210" r="161" fill={`url(#${uid}-lake)`} stroke="#c0e1cf" />
            <circle cx="200" cy="210" r="120" fill="#b5ddc6" fillOpacity=".25" stroke="#abd4be" />
            <circle cx="200" cy="210" r="80" fill="#96cdb0" fillOpacity=".25" stroke="#99cbb0" />
            <g fill="none" stroke="#fff" opacity=".45" strokeWidth="1.5">
              <path d="M70 175 Q87 107 152 75" />
              <path d="M83 183 Q98 127 145 105" />
              <path d="M244 348 Q310 326 334 268" />
              <path d="M250 334 Q296 313 318 270" />
            </g>
            {rings.map((radius, index) => (
              <circle key={radius} className="kr-band" cx="200" cy="210" r={radius} fill={`url(#${uid}-refraction)`} style={{ "--kr-delay": `${1.1 + index * 0.12}s` }} />
            ))}
            <g fill="#316c59" textAnchor="middle" fontSize="12" fontWeight="600">
              <text x="200" y="72">Inspire others</text>
              <text x="200" y="112">Act of kindness</text>
              <text x="200" y="152">Self-care</text>
              <text x="200" y="352">A kinder community</text>
            </g>
            <g className="kr-heart">
              <circle cx="200" cy="210" r="38" fill="#008578" opacity=".09" />
              <circle cx="200" cy="210" r="34" fill={`url(#${uid}-heart)`} />
              <path d="M200 230 C191 221 178 212 178 201 C178 187 193 186 200 197 C207 186 222 187 222 201 C222 212 209 221 200 230Z" fill="#fff" />
            </g>
            <g className="kr-drop">
              <path d="M200 173 C193 187 185 194 185 204 A15 15 0 0 0 215 204 C215 194 207 187 200 173Z" fill={`url(#${uid}-drop)`} />
              <ellipse cx="193" cy="198" rx="3" ry="7" fill="#fff" opacity=".75" />
            </g>
          </svg>
        </div>
        <section className="kr-stage" aria-label="Kindness ripple actions">
          <div className="kr-stage-copy" aria-live="polite">
            <h2 className="kr-message">{stage === "complete" ? "Now, make your ripple real." : "Your kindness holds endless possibilities."}</h2>
            <p className="kr-description">{stage === "complete" ? "If you feel ready, pass a little kindness on to someone else." : stage === "playing" ? "Watch how one small drop creates a ripple." : "See how one small act can create a ripple."}</p>
          </div>
          {stage === "complete" ? (
            <div className="kr-controls">
              <button type="button" className="kr-forward-btn" onClick={() => setShowPayItForward(true)}>♡ Pay It Forward →</button>
              <button type="button" className="kr-skip-btn" onClick={() => handleContinueToReflection()}>Maybe another time</button>
              <button type="button" className="kr-replay-btn" onClick={() => setStage("playing")}>↻ Replay ripple</button>
            </div>
          ) : (
            <div className="kr-controls">
              <button type="button" className="kr-release-btn" disabled={stage === "playing"} onClick={() => setStage("playing")}>{stage === "playing" ? "Your ripple is spreading…" : "💧 Release a drop of kindness"}</button>
            </div>
          )}
        </section>
        <p className="kr-values">SELF-CARE · KINDNESS · CONNECTION</p>
      </div>
      {showPayItForward && <PayItForward checkInId={location.state?.checkInId ?? null} onClose={() => setShowPayItForward(false)} onContinue={handleContinueToReflection} />}
    </div>
  );
}
