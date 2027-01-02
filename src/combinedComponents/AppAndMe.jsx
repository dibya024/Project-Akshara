import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowUpRight,
  Bell,
  CalendarDays,
  Clock3,
  Eye,
  Heart,
  ShieldCheck,
  Sparkles,
  UserRound,
} from "lucide-react";

import { fetchTodayScreenTimeStats } from "../api/AppUsage";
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
        if (active) {
          setTodayUsageError(
            error instanceof Error
              ? error.message
              : "Unable to load today's usage.",
          );
        }
      });

    return () => {
      active = false;
    };
  }, []);

  const displayName = loginUser?.name?.trim() || "there";

  return (
    <main className="app-me-page">
      <header className="app-me-page-header">
        <div>
          <p className="app-me-page-kicker">
            <Sparkles size={14} aria-hidden="true" />
            YOUR SPACE
          </p>
          <h1>App &amp; Me</h1>
          <p>Welcome back, {displayName}. Your Akshara at a glance.</p>
        </div>
        <span className="app-me-date-label">
          <CalendarDays size={16} aria-hidden="true" />
          Today
        </span>
      </header>

      <section className="app-me-overview" aria-labelledby="app-me-overview-title">
        <div className="app-me-overview-heading">
          <div>
            <span className="app-me-section-label">OVERVIEW</span>
            <h2 id="app-me-overview-title">Your time</h2>
          </div>
          <span className="app-me-overview-caption">
            A mindful look at your activity
          </span>
        </div>

        <div className="app-me-usage-grid">
          <article className="app-me-usage-item app-me-usage-item-today">
            <span className="app-me-usage-label">
              <CalendarDays size={16} aria-hidden="true" />
              Today
            </span>
            <strong>
              {todaySeconds === null
                ? todayUsageError
                  ? "Unavailable"
                  : "Loading..."
                : formatSessionTime(todaySeconds)}
            </strong>
            <small>
              {todayUsageError || "Total time in Akshara today"}
            </small>
          </article>
          <article className="app-me-usage-item">
            <span className="app-me-usage-label">
              <Clock3 size={16} aria-hidden="true" />
              Current session
            </span>
            <strong>{formatSessionTime(sessionSeconds)}</strong>
            <small>Counts while this app tab is visible</small>
          </article>
          <article className="app-me-usage-item app-me-usage-item-muted">
            <span className="app-me-usage-label">
              <CalendarDays size={16} aria-hidden="true" />
              Last 7 days
            </span>
            <strong>Not available</strong>
            <small>Weekly history is not available yet</small>
          </article>
        </div>

        <div className="app-me-session-control">
          <div className="app-me-session-control-copy">
            <span className="app-me-session-control-icon">
              <Clock3 size={17} aria-hidden="true" />
            </span>
            <span>
              <strong>Floating session counter</strong>
              <small>Keep the live timer visible while you browse.</small>
            </span>
          </div>
          <button
            className={`app-me-popup-switch${showSessionPopup ? " is-active" : ""}`}
            type="button"
            role="switch"
            aria-checked={showSessionPopup}
            aria-label="Show floating session counter"
            onClick={onToggleSessionPopup}
          >
            <span />
          </button>
        </div>
        <p className="app-me-usage-note">
          Turning off the counter does not stop session tracking.
        </p>
      </section>

      <section className="app-me-shortcuts" aria-labelledby="app-me-shortcuts-title">
        <div className="app-me-section-heading">
          <div>
            <span className="app-me-section-label">QUICK ACCESS</span>
            <h2 id="app-me-shortcuts-title">Manage your space</h2>
          </div>
        </div>
        <div className="app-me-shortcut-grid">
          <button
            className="app-me-shortcut"
            type="button"
            onClick={() => navigate("/private/settings")}
          >
            <span className="app-me-shortcut-icon app-me-shortcut-icon-cyan">
              <Bell size={19} aria-hidden="true" />
            </span>
            <span className="app-me-shortcut-copy">
              <strong>Settings &amp; privacy</strong>
              <small>
                <Eye size={13} aria-hidden="true" />
                Notifications and visibility
              </small>
            </span>
            <ArrowUpRight size={17} aria-hidden="true" />
          </button>

          <button
            className="app-me-shortcut"
            type="button"
            onClick={() => navigate("/myPrivateProfile")}
          >
            <span className="app-me-shortcut-icon app-me-shortcut-icon-violet">
              <UserRound size={19} aria-hidden="true" />
            </span>
            <span className="app-me-shortcut-copy">
              <strong>My account</strong>
              <small>
                <ShieldCheck size={13} aria-hidden="true" />
                Profile and account details
              </small>
            </span>
            <ArrowUpRight size={17} aria-hidden="true" />
          </button>
        </div>
      </section>

      <section className="app-me-wellbeing" aria-labelledby="app-me-wellbeing-title">
        <span className="app-me-wellbeing-icon" aria-hidden="true">
          <Heart size={19} />
        </span>
        <div>
          <span className="app-me-section-label">A GENTLE REMINDER</span>
          <h2 id="app-me-wellbeing-title">Use your time with intention.</h2>
          <p>
            Take a pause when you need one, and keep the parts of Akshara that
            feel useful to you.
          </p>
        </div>
      </section>
    </main>
  );
};

export default AppAndMe;
