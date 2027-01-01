import { useEffect, useState } from "react";
import {
  Activity,
  ArrowDownRight,
  ArrowUpRight,
  BadgeCheck,
  BriefcaseBusiness,
  Clock3,
  Eye,
  EyeOff,
  Heart,
  LockKeyhole,
  MessageSquareText,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";

import { fetchTodayScreenTimeStats } from "../api/AppUsage";
import "../CSS/socialCSS/aksharaControls.css";

const dailyMetrics = [
  {
    id: "profile-time",
    label: "Browsing author profiles",
    value: "Not tracked",
    detail: "Profile-specific time isn't measured yet",
    Icon: Eye,
  },
  {
    id: "comment-time",
    label: "Time commenting",
    value: "Not tracked",
    detail: "Comment-specific time isn't measured yet",
    Icon: MessageSquareText,
  },
  {
    id: "profiles-viewed",
    label: "Profiles explored",
    value: "Not tracked",
    detail: "Profile visit history isn't available yet",
    Icon: Users,
  },
];

const privacyFields = [
  {
    id: "name",
    label: "Display name",
    description: "Shown with your public posts",
    initialPublic: true,
  },
  {
    id: "profession",
    label: "Professional title",
    description: "Shown on your professional profile",
    initialPublic: false,
  },
  {
    id: "location",
    label: "Location",
    description: "A personal detail that may appear on your profile",
    initialPublic: false,
  },
  {
    id: "email",
    label: "Email address",
    description: "Keep contact information off your public profile",
    initialPublic: false,
  },
  {
    id: "phone",
    label: "Phone number",
    description: "Keep contact information off your public profile",
    initialPublic: false,
  },
];

const contentTypes = [
  "Personal stories",
  "Professional insights",
  "News and updates",
  "Creative work",
  "Community discussions",
];

const formatDuration = (seconds) => {
  if (!Number.isFinite(seconds)) return "—";

  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;

  return hours > 0 ? `${hours}h ${remainingMinutes}m` : `${minutes}m`;
};

const AksharaControls = () => {
  const [todaySeconds, setTodaySeconds] = useState(null);
  const [usageError, setUsageError] = useState("");
  const [publicFields, setPublicFields] = useState(() =>
    Object.fromEntries(
      privacyFields.map(({ id, initialPublic }) => [id, initialPublic]),
    ),
  );

  useEffect(() => {
    let active = true;

    fetchTodayScreenTimeStats()
      .then(({ seconds }) => {
        if (active) setTodaySeconds(seconds);
      })
      .catch((error) => {
        if (active) {
          setUsageError(
            error instanceof Error
              ? error.message
              : "Unable to load today's app usage.",
          );
        }
      });

    return () => {
      active = false;
    };
  }, []);

  const togglePublicField = (fieldId) => {
    setPublicFields((current) => ({
      ...current,
      [fieldId]: !current[fieldId],
    }));
  };

  return (
    <main className="ak-controls" aria-labelledby="ak-controls-title">
      <header className="ak-controls__hero">
        <div className="ak-controls__hero-copy">
          <span className="ak-controls__eyebrow">
            <ShieldCheck size={14} aria-hidden="true" />
            Your space, your choices
          </span>
          <h1 id="ak-controls-title">Akshara Controls</h1>
          <p>
            Understand your activity, shape your feed, and decide what you
            share.
          </p>
        </div>
        <div className="ak-controls__hero-note">
          <span className="ak-controls__hero-note-icon">
            <LockKeyhole size={18} aria-hidden="true" />
          </span>
          <span>
            <strong>Personal dashboard</strong>
            <small>Your insights are for you</small>
          </span>
        </div>
      </header>

      <section
        className="ak-controls__section"
        aria-labelledby="ak-controls-daily-title"
      >
        <div className="ak-controls__section-heading">
          <div>
            <span className="ak-controls__eyebrow">Daily usage</span>
            <h2 id="ak-controls-daily-title">Your time today</h2>
          </div>
          <span className="ak-controls__date-chip">
            <Activity size={15} aria-hidden="true" />
            Today
          </span>
        </div>

        <div className="ak-controls__metric-grid">
          <article className="ak-controls__metric ak-controls__metric--primary">
            <span className="ak-controls__metric-icon">
              <Clock3 size={19} aria-hidden="true" />
            </span>
            <span className="ak-controls__metric-label">Total app time</span>
            <strong className="ak-controls__metric-value" aria-live="polite">
              {formatDuration(todaySeconds)}
            </strong>
            <span className="ak-controls__metric-detail">
              Time spent in Akshara today
            </span>
          </article>
          {dailyMetrics.map(({ id, label, value, detail, Icon }) => (
            <article className="ak-controls__metric" key={id}>
              <span className="ak-controls__metric-icon">
                <Icon size={19} aria-hidden="true" />
              </span>
              <span className="ak-controls__metric-label">{label}</span>
              <strong className="ak-controls__metric-value ak-controls__metric-value--muted">
                {value}
              </strong>
              <span className="ak-controls__metric-detail">{detail}</span>
            </article>
          ))}
        </div>
        {usageError && (
          <p className="ak-controls__error" role="alert">
            {usageError}
          </p>
        )}
      </section>

      <div className="ak-controls__two-column">
        <section
          className="ak-controls__panel"
          aria-labelledby="ak-controls-content-title"
        >
          <div className="ak-controls__panel-heading">
            <span className="ak-controls__panel-icon ak-controls__panel-icon--violet">
              <Sparkles size={18} aria-hidden="true" />
            </span>
            <div>
              <span className="ak-controls__eyebrow">Your feed</span>
              <h2 id="ak-controls-content-title">Preferences &amp; discovery</h2>
            </div>
          </div>
          <p className="ak-controls__panel-description">
            Compare what you prefer with the content appearing in your feed.
          </p>
          <div className="ak-controls__comparison">
            <div className="ak-controls__comparison-labels">
              <span>
                <i className="ak-controls__legend-dot ak-controls__legend-dot--preferred" />
                Preferred
              </span>
              <span>
                <i className="ak-controls__legend-dot ak-controls__legend-dot--consumed" />
                Recently consumed
              </span>
            </div>
            <div className="ak-controls__empty-state">
              <span className="ak-controls__empty-icon">
                <Sparkles size={18} aria-hidden="true" />
              </span>
              <strong>Personalized comparison is not ready yet</strong>
              <p>
                Content preferences and feed categories aren’t being collected
                yet.
              </p>
            </div>
          </div>
          <div className="ak-controls__topic-list" aria-label="Content categories">
            {contentTypes.map((contentType) => (
              <span className="ak-controls__topic" key={contentType}>
                {contentType}
              </span>
            ))}
          </div>
        </section>

        <section
          className="ak-controls__panel"
          aria-labelledby="ak-controls-feed-title"
        >
          <div className="ak-controls__panel-heading">
            <span className="ak-controls__panel-icon ak-controls__panel-icon--blue">
              <Users size={18} aria-hidden="true" />
            </span>
            <div>
              <span className="ak-controls__eyebrow">Social page</span>
              <h2 id="ak-controls-feed-title">What appears in your feed</h2>
            </div>
          </div>
          <p className="ak-controls__panel-description">
            See the mix of verified and unverified authors’ posts shown to you.
          </p>
          <div className="ak-controls__feed-stats">
            <div className="ak-controls__feed-stat">
              <span className="ak-controls__feed-stat-icon ak-controls__feed-stat-icon--verified">
                <BadgeCheck size={18} aria-hidden="true" />
              </span>
              <span>
                <small>Verified authors</small>
                <strong>Not tracked</strong>
              </span>
            </div>
            <div className="ak-controls__feed-stat">
              <span className="ak-controls__feed-stat-icon">
                <Users size={18} aria-hidden="true" />
              </span>
              <span>
                <small>Other authors</small>
                <strong>Not tracked</strong>
              </span>
            </div>
          </div>
          <p className="ak-controls__footnote">
            Feed composition analytics are not available yet.
          </p>
        </section>
      </div>

      <section
        className="ak-controls__section ak-controls__privacy"
        aria-labelledby="ak-controls-privacy-title"
      >
        <div className="ak-controls__section-heading">
          <div>
            <span className="ak-controls__eyebrow">Visibility</span>
            <h2 id="ak-controls-privacy-title">Your personal details</h2>
            <p className="ak-controls__section-description">
              Preview which details you want visible on public profiles.
            </p>
          </div>
          <span className="ak-controls__preview-badge">Preview only</span>
        </div>

        <div className="ak-controls__privacy-layout">
          <div className="ak-controls__privacy-list">
            {privacyFields.map(({ id, label, description }) => (
              <div className="ak-controls__privacy-row" key={id}>
                <span className="ak-controls__privacy-symbol">
                  {publicFields[id] ? (
                    <Eye size={17} aria-hidden="true" />
                  ) : (
                    <EyeOff size={17} aria-hidden="true" />
                  )}
                </span>
                <span className="ak-controls__privacy-copy">
                  <strong>{label}</strong>
                  <small>{description}</small>
                </span>
                <button
                  className={`ak-controls__switch${publicFields[id] ? " is-on" : ""}`}
                  type="button"
                  role="switch"
                  aria-checked={publicFields[id]}
                  aria-label={`${label} ${publicFields[id] ? "public" : "private"} (preview only)`}
                  onClick={() => togglePublicField(id)}
                >
                  <span />
                </button>
                <span
                  className={`ak-controls__visibility${publicFields[id] ? " is-public" : ""}`}
                >
                  {publicFields[id] ? "Public" : "Private"}
                </span>
              </div>
            ))}
          </div>

          <aside className="ak-controls__privacy-aside">
            <span className="ak-controls__privacy-aside-icon">
              <ShieldCheck size={20} aria-hidden="true" />
            </span>
            <h3>Post privacy check</h3>
            <p>
              Akshara isn’t currently scanning post text for personal details.
              Review posts before sharing sensitive information.
            </p>
            <span className="ak-controls__status-pill">
              <span />
              Scanning not available
            </span>
          </aside>
        </div>
        <p className="ak-controls__footnote">
          These switches are a visual preview and do not change or save your
          profile settings yet.
        </p>
      </section>

      <div className="ak-controls__two-column">
        <section
          className="ak-controls__panel"
          aria-labelledby="ak-controls-involvement-title"
        >
          <div className="ak-controls__panel-heading">
            <span className="ak-controls__panel-icon ak-controls__panel-icon--orange">
              <Heart size={18} aria-hidden="true" />
            </span>
            <div>
              <span className="ak-controls__eyebrow">Engagement</span>
              <h2 id="ak-controls-involvement-title">Recent involvement</h2>
            </div>
          </div>
          <div className="ak-controls__trend-placeholder">
            <div className="ak-controls__trend-label">
              <span>Recent post activity</span>
              <span className="ak-controls__trend-notice">No trend data</span>
            </div>
            <div className="ak-controls__trend-visual" aria-hidden="true" />
            <div className="ak-controls__trend-empty">
              <ArrowUpRight size={14} aria-hidden="true" />
              Changes in your involvement will appear when activity tracking is
              available.
            </div>
          </div>
          <div className="ak-controls__trend-legend">
            <span>
              <ArrowUpRight size={14} aria-hidden="true" />
              Increase
            </span>
            <span>
              <ArrowDownRight size={14} aria-hidden="true" />
              Decrease
            </span>
          </div>
        </section>

        <section
          className="ak-controls__panel"
          aria-labelledby="ak-controls-viewers-title"
        >
          <div className="ak-controls__panel-heading">
            <span className="ak-controls__panel-icon ak-controls__panel-icon--green">
              <Eye size={18} aria-hidden="true" />
            </span>
            <div>
              <span className="ak-controls__eyebrow">Your profile</span>
              <h2 id="ak-controls-viewers-title">Profile viewers</h2>
            </div>
          </div>
          <div className="ak-controls__viewer-empty">
            <span className="ak-controls__viewer-orbit">
              <Eye size={23} aria-hidden="true" />
            </span>
            <strong>Viewer insights aren’t available yet</strong>
            <p>
              Profile visits are not currently recorded. No viewer information
              is shown or stored here.
            </p>
          </div>
        </section>
      </div>

      <section
        className="ak-controls__professional"
        aria-labelledby="ak-controls-professional-title"
      >
        <span className="ak-controls__professional-icon">
          <BriefcaseBusiness size={19} aria-hidden="true" />
        </span>
        <div className="ak-controls__professional-copy">
          <span className="ak-controls__eyebrow">Professional profile</span>
          <h2 id="ak-controls-professional-title">
            Make your expertise easier to discover
          </h2>
          <p>
            Preferred professional topics and recommendations will appear here
            once preference tracking is available.
          </p>
        </div>
        <span className="ak-controls__coming-soon">
          <span />
          Coming later
        </span>
      </section>
    </main>
  );
};

export default AksharaControls;
