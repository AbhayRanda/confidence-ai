import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Mic,
  Video,
  BookOpen,
  Sparkles,
  ArrowRight,
  Clock,
  Target,
  CheckCircle2,
  RotateCcw,
} from "lucide-react";
import { GLBAvatar } from "../components/ai-character/GLBAvatar";
import { CHARACTER_STATES } from "../components/ai-character/CharacterAnimations";
import "./Practice.css";

const DRILL_MODES = [
  {
    id: "presentation",
    title: "Presentation Studio",
    tag: "60-Second Full Assessment",
    desc: "Record a comprehensive talk or slide pitch. Analyzes all 6 biometric dimensions including gaze drift, spine posture, and vocal cadence.",
    icon: <Video size={24} />,
    color: "#7c5cfc",
    bg: "rgba(124, 92, 252, 0.12)",
    route: "/ai",
    bullets: [
      "Tracks 33 skeletal posture landmarks",
      "Measures exact words-per-minute",
      "Generates 7-day personalized plan",
    ],
  },
  {
    id: "quick-check",
    title: "30-Second Focus Drill",
    tag: "Speed Micro-Workout",
    desc: "Target one specific weakness: eliminate filler words, lock uninterrupted eye contact, or warm up natural facial engagement.",
    icon: <Target size={24} />,
    color: "#10b981",
    bg: "rgba(16, 185, 129, 0.12)",
    route: "/ai",
    bullets: [
      "Instant feedback on single metric",
      "Live visual threshold meters",
      "Perfect for pre-meeting warmups",
    ],
  },
  {
    id: "read-aloud",
    title: "Executive Script Read Aloud",
    tag: "Vocal Clarity & Cadence",
    desc: "Read curated or AI-generated executive speeches aloud. Trains vocal modulation, confident breathing, and pauses.",
    icon: <BookOpen size={24} />,
    color: "#f59e0b",
    bg: "rgba(245, 158, 11, 0.12)",
    route: "/resources",
    bullets: [
      "Highlights filler words in real-time",
      "Pacing metronome indicator",
      "Curated leadership monologues",
    ],
  },
  {
    id: "live-coach",
    title: "3D Avatar Mock Interview",
    tag: "Interactive Conversation",
    desc: "Engage in real-time vocal Q&A with our 3D VRM humanoid coach across HR, Technical, or Leadership interview scenarios.",
    icon: <Mic size={24} />,
    color: "#ec4899",
    bg: "rgba(236, 72, 153, 0.12)",
    route: "/live",
    bullets: [
      "Spoken follow-up questions",
      "Dynamic difficulty adjustment",
      "Empathetic facial reactions",
    ],
  },
];

const PROMPTS = [
  "“Tell me about yourself and what drives your professional ambition.”",
  "“Describe a high-stakes disagreement with a teammate and how you resolved it.”",
  "“Pitch a new product concept to an executive leadership team in 45 seconds.”",
  "“Walk through a complex project where you had to adapt quickly under tight deadlines.”",
];

// Presentation states that cycle in the live avatar preview
const PRES_CYCLE = [
  { state: CHARACTER_STATES.GREETING,     label: 'Greeting',     tip: 'Start with a confident opener' },
  { state: CHARACTER_STATES.PRESENTING,   label: 'Presenting',   tip: 'Open chest, active gestures' },
  { state: CHARACTER_STATES.OPEN_GESTURE, label: 'Open Gesture', tip: 'Invite the audience in' },
  { state: CHARACTER_STATES.TALKING,      label: 'Talking',      tip: 'Clear articulation & rhythm' },
  { state: CHARACTER_STATES.POINT_GESTURE,label: 'Pointing',     tip: 'Emphasise key data points' },
  { state: CHARACTER_STATES.PAUSE_BREATH, label: 'Pause',        tip: 'Strategic silence builds weight' },
  { state: CHARACTER_STATES.POWER_CLOSE,  label: 'Power Close',  tip: 'Land with conviction' },
  { state: CHARACTER_STATES.ENCOURAGING,  label: 'Encouraging',  tip: 'Finish with energy & warmth' },
];

export default function Practice() {
  const navigate = useNavigate();
  const [selectedPromptIndex, setSelectedPromptIndex] = useState(0);
  const [presIndex, setPresIndex] = useState(0);
  const [presStateOverride, setPresStateOverride] = useState(null);
  const [avatarReady, setAvatarReady] = useState(false);

  // Auto-cycle through presentation states every 3 s when no override
  useEffect(() => {
    if (presStateOverride !== null) return;
    const id = setInterval(() => {
      setPresIndex((i) => (i + 1) % PRES_CYCLE.length);
    }, 3000);
    return () => clearInterval(id);
  }, [presStateOverride]);

  const currentPres = PRES_CYCLE[presIndex];
  const activeState = presStateOverride ?? currentPres.state;

  return (
    <div className="practice-page">
      <div className="practice-container">
        {/* Header */}
        <div className="practice-header animate-fadeUp">
          <div className="practice-badge">
            <Sparkles size={14} /> Training Studio
          </div>
          <h1 className="practice-title">Practice Studio</h1>
          <p className="practice-subtitle">
            Choose a targeted drill to sharpen your public speaking, interview delivery, and body language.
          </p>
        </div>

        {/* Dynamic Prompt Box */}
        <div className="practice-prompt-card animate-fadeUp">
          <div className="practice-prompt-header">
            <span className="practice-prompt-tag">Suggested Drill Topic</span>
            <button
              className="practice-prompt-refresh"
              onClick={() => setSelectedPromptIndex((prev) => (prev + 1) % PROMPTS.length)}
            >
              <RotateCcw size={14} /> New Prompt
            </button>
          </div>
          <p className="practice-prompt-text">{PROMPTS[selectedPromptIndex]}</p>
          <div className="practice-prompt-footer">
            <span className="practice-prompt-hint">
              <Clock size={14} /> Recommended duration: 45–60 seconds
            </span>
            <Link to="/ai" className="practice-prompt-action">
              Practice This Now <ArrowRight size={14} />
            </Link>
          </div>
        </div>

        {/* ── Presentation Skills Avatar Preview ───────────────── */}
        <div className="practice-avatar-section animate-fadeUp">
          <div className="practice-avatar-panel">
            <div className="practice-avatar-canvas-wrap">
              <GLBAvatar
                state={activeState}
                isSpeaking={
                  activeState === CHARACTER_STATES.TALKING ||
                  activeState === CHARACTER_STATES.PRESENTING ||
                  activeState === CHARACTER_STATES.POWER_CLOSE
                }
                showPresControls={false}
                onReady={() => setAvatarReady(true)}
                className="practice-avatar-glb"
              />
            </div>

            <div className="practice-avatar-info">
              <div className="practice-avatar-heading">
                <span className="practice-avatar-badge">
                  <Sparkles size={12} /> Live Avatar Preview
                </span>
                <h2 className="practice-avatar-title">Presentation Skills Coach</h2>
                <p className="practice-avatar-sub">
                  Your 3D coach demonstrates each technique live. Click a skill to trigger it, or watch the auto-cycle.
                </p>
              </div>

              {/* State pill selector */}
              <div className="practice-pres-pills">
                {PRES_CYCLE.map((item, idx) => (
                  <button
                    key={item.state}
                    className={`practice-pres-pill${
                      (presStateOverride === null && presIndex === idx) ||
                      presStateOverride === item.state
                        ? ' practice-pres-pill--active'
                        : ''
                    }`}
                    onClick={() => {
                      if (presStateOverride === item.state) {
                        setPresStateOverride(null);
                      } else {
                        setPresStateOverride(item.state);
                        setPresIndex(idx);
                      }
                    }}
                  >
                    {item.label}
                  </button>
                ))}
                {presStateOverride !== null && (
                  <button
                    className="practice-pres-pill practice-pres-pill--reset"
                    onClick={() => setPresStateOverride(null)}
                    title="Resume auto-cycle"
                  >
                    ↺ Auto
                  </button>
                )}
              </div>

              {/* Live tip for active state */}
              <div className="practice-pres-tip">
                <span className="practice-pres-tip-label">Coach tip</span>
                <p className="practice-pres-tip-text">
                  {presStateOverride
                    ? PRES_CYCLE.find((p) => p.state === presStateOverride)?.tip
                    : currentPres.tip}
                </p>
              </div>

              <Link to="/live" className="practice-avatar-cta">
                Start Live Session with Coach <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>

        {/* Drill Modes Grid */}
        <div className="practice-modes-grid animate-fadeUp">
          {DRILL_MODES.map((mode) => (
            <div key={mode.id} className="practice-mode-card">
              <div className="practice-mode-header">
                <div className="practice-mode-icon" style={{ background: mode.bg, color: mode.color }}>
                  {mode.icon}
                </div>
                <span className="practice-mode-tag">{mode.tag}</span>
              </div>
              <h2 className="practice-mode-title">{mode.title}</h2>
              <p className="practice-mode-desc">{mode.desc}</p>

              <ul className="practice-mode-bullets">
                {mode.bullets.map((b, i) => (
                  <li key={i}>
                    <CheckCircle2 size={14} style={{ color: mode.color, flexShrink: 0 }} />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={() => navigate(mode.route)}
                className="practice-mode-btn"
                style={{ borderColor: mode.color }}
              >
                <span>Launch Drill</span>
                <ArrowRight size={16} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
