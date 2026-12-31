import { useState, useEffect } from "react";

import { useNavigate } from "react-router-dom";

import { fetchTodayScreenTimeStats } from "../api/AppUsage";

import {
  ArrowRight,
  Bell,
  CalendarDays,
  Clock,
  Eye,
  Heart,
  LockKeyhole,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  UserRoundCog,
} from "lucide-react";

import "../CSS/commonCSS/appAndMe.css";

function formatSessionTime(totalSeconds = 0) {
  const safeSeconds = Math.max(0, Math.floor(totalSeconds));
  const hours = Math.floor(safeSeconds / 3600);
  const minutes = Math.floor((safeSeconds % 3600) / 60);
  const seconds = safeSeconds % 60;

  if (hours > 0) return `${hours}h ${minutes}m`;
  return `${minutes}m ${String(seconds).padStart(2, "0")}s`;
}

const AppAndMe = ({
  loginUser,
  sessionSeconds = 0,
  showSessionPopup,
  onToggleSessionPopup,
}) => {
  const navigate = useNavigate();

  const [todaySeconds, setTodaySeconds] = useState(null);
  const [todayUsageError, setTodayUsageError] = useState("");

  useEffect(() => {
    let active = true;

    fetchTodayScreenTimeStats()
      .then(({ seconds }) => {
        if (active) setTodaySeconds(seconds);
      })
      .catch((error) => {
        if (active) setTodayUsageError(error.message);
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <main className="app-me-page">
      <header className="app-me-header">
        {/* <div>
          <p className="app-me-intro">
            Welcome back, <strong>{loginUser?.name || "there"}</strong>. See how
            you use Akshara, manage your preferences, and take a mindful pause.
          </p>
        </div> */}
        {/* <div className="app-me-header-mark" aria-hidden="true">
          <UserRoundCog size={25} strokeWidth={1.7} />
          <span>Your space</span>
        </div> */}
      </header>

      <section className="app-me-hero" aria-labelledby="app-me-hero-title">
        <div className="app-me-hero-copy">
          <p className="app-me-hero-kicker">
            <Sparkles size={15} aria-hidden="true" />
            DIGITAL WELLBEING
          </p>
          <h2 id="app-me-hero-title">Make your time here work for you.</h2>
          <p>
            A calm place to understand your app habits, choose what feels right,
            and stay in control of your experience.
          </p>
        </div>
        <div className="app-me-session-card">
          <div className="app-me-session-label">
            <Clock size={17} aria-hidden="true" />
            <span>Current session</span>
          </div>
          <strong>{formatSessionTime(sessionSeconds)}</strong>
          <span className="app-me-session-note">
            Counts while this app tab is visible
          </span>
        </div>
      </section>

      <section className="app-me-card app-me-usage-card">
        <div className="app-me-card-heading">
          <div className="app-me-icon app-me-icon-cyan">
            <CalendarDays size={20} aria-hidden="true" />
          </div>
          <div>
            <h2>Usage overview</h2>
            <p>Your time in Akshara, at a glance.</p>
          </div>
        </div>

        <div className="app-me-usage-stats">
          <div className="app-me-usage-stat">
            <span>Today</span>

            <strong>
              {todaySeconds === null
                ? todayUsageError
                  ? "Unable to load stats"
                  : "Loading..."
                : formatSessionTime(todaySeconds)}
            </strong>

            <small>Daily history view is coming next.</small>
          </div>
          <div className="app-me-usage-stat">
            <span>Last 7 days</span>
            <strong>Not available yet</strong>
            <small>Weekly history view is coming next.</small>
          </div>
        </div>
        <div className="app-me-popup-control">
          <div>
            <strong id="app-me-popup-label">Floating session counter</strong>
            <span id="app-me-popup-description">
              Show a compact live timer while browsing other pages.
            </span>
          </div>
          <button
            className={`app-me-popup-switch${showSessionPopup ? " is-active" : ""}`}
            type="button"
            role="switch"
            aria-checked={showSessionPopup}
            aria-labelledby="app-me-popup-label"
            aria-describedby="app-me-popup-description"
            onClick={onToggleSessionPopup}
          >
            <span />
          </button>
        </div>
        <p className="app-me-usage-note">
          This switch only controls the floating counter; session tracking
          continues when it is off.
        </p>
      </section>

      <div className="app-me-card-grid">
        <section className="app-me-card">
          <div className="app-me-card-heading">
            <div className="app-me-icon app-me-icon-violet">
              <SlidersHorizontal size={20} aria-hidden="true" />
            </div>
            <div>
              <h2>Social preferences</h2>
              <p>Shape how Akshara fits into your day.</p>
            </div>
          </div>

          <ul className="app-me-feature-list">
            <li>
              <Eye size={17} aria-hidden="true" />
              <span>Privacy and visibility</span>
            </li>
            <li>
              <Bell size={17} aria-hidden="true" />
              <span>Notifications and read receipts</span>
            </li>
          </ul>

          <button
            className="app-me-link-button"
            type="button"
            onClick={() => navigate("/private/settings")}
          >
            Review preferences
            <ArrowRight size={16} aria-hidden="true" />
          </button>
        </section>

        <section className="app-me-card">
          <div className="app-me-card-heading">
            <div className="app-me-icon app-me-icon-green">
              <ShieldCheck size={20} aria-hidden="true" />
            </div>
            <div>
              <h2>Security snapshot</h2>
              <p>A quick look at your account session.</p>
            </div>
          </div>

          <div className="app-me-security-status">
            <span className="app-me-status-dot" aria-hidden="true" />
            <div>
              <strong>Signed in</strong>
              <span>{loginUser?.email || "Your account is active"}</span>
            </div>
          </div>
          <p className="app-me-card-copy">
            Review your account details and available privacy controls.
          </p>

          <button
            className="app-me-link-button"
            type="button"
            onClick={() => navigate("/myPrivateProfile")}
          >
            Review account
            <ArrowRight size={16} aria-hidden="true" />
          </button>
          <div className="app-me-security-footnote">
            <LockKeyhole size={14} aria-hidden="true" />
            <span>Detailed security activity is not available yet.</span>
          </div>
        </section>
      </div>

      <section className="app-me-card app-me-wellbeing-card">
        <div className="app-me-card-heading">
          <div className="app-me-icon app-me-icon-orange">
            <Heart size={20} aria-hidden="true" />
          </div>
          <div>
            <h2>A small wellbeing check-in</h2>
            <p>Gentle reminders for a more intentional app experience.</p>
          </div>
        </div>

        <div className="app-me-wellbeing-grid">
          <article>
            <span>01</span>
            <h3>Pause with purpose</h3>
            <p>Before you continue, ask what you came here to do.</p>
          </article>
          <article>
            <span>02</span>
            <h3>Take a breather</h3>
            <p>A short break is always okay when you need one.</p>
          </article>
          <article>
            <span>03</span>
            <h3>Curate your space</h3>
            <p>Choose notifications and content that feel useful to you.</p>
          </article>
        </div>
      </section>
    </main>
  );
};

export default AppAndMe;
