import { useEffect, useState } from "react";
import {
  Bell,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  ShieldCheck,
  UserRound,
  UsersRound,
} from "lucide-react";

import { fetchCurrentUser } from "../api/auth";
import "../CSS/commonCSS/settings.css";

const settingsSections = [
  { id: "account", label: "Account", Icon: UserRound },
  { id: "notifications", label: "Notifications", Icon: Bell },
  { id: "privacy", label: "Privacy", Icon: LockKeyhole },
  { id: "visibility", label: "Visibility", Icon: UsersRound },
];

const defaults = {
  messages: true,
  mentions: true,
  sounds: false,
  readReceipts: true,
  lastSeen: true,
  typingStatus: true,
  contactVisibility: "contacts",
};

const Toggle = ({ checked, onChange, label }) => (
  <button
    type="button"
    role="switch"
    aria-checked={checked}
    aria-label={label}
    className={`settings-toggle${checked ? " is-active" : ""}`}
    onClick={() => onChange(!checked)}
  >
    <span aria-hidden="true" />
  </button>
);

const SettingsPage = () => {
  const [activeSection, setActiveSection] = useState("account");
  const [account, setAccount] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [preferences, setPreferences] = useState(() => {
    try {
      const saved = window.localStorage.getItem("akshara-settings");
      return saved ? { ...defaults, ...JSON.parse(saved) } : defaults;
    } catch {
      return defaults;
    }
  });

  useEffect(() => {
    let active = true;

    fetchCurrentUser()
      .then((user) => {
        if (active) setAccount(user);
      })
      .catch((loadError) => {
        if (active) {
          setError(
            loadError instanceof Error
              ? loadError.message
              : "Unable to load account.",
          );
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    window.localStorage.setItem(
      "akshara-settings",
      JSON.stringify(preferences),
    );
  }, [preferences]);

  const updatePreference = (key, value) => {
    setPreferences((current) => ({ ...current, [key]: value }));
  };

  const name = account?.name?.trim() || "Your account";
  const initial = name.charAt(0).toUpperCase();

  return (
    <section className="settings-page">
      <header className="settings-header">
        <div>
          <p className="settings-eyebrow">Preferences</p>
          <h1>Settings</h1>
        </div>
      </header>

      <div className="settings-shell">
        <nav className="settings-tabs" aria-label="Settings sections">
          {settingsSections.map(({ id, label, Icon }) => (
            <button
              type="button"
              key={id}
              role="tab"
              aria-selected={activeSection === id}
              aria-controls={`settings-panel-${id}`}
              className={activeSection === id ? "is-active" : ""}
              onClick={() => setActiveSection(id)}
            >
              <Icon size={17} strokeWidth={1.8} aria-hidden="true" />
              <span>{label}</span>
            </button>
          ))}
        </nav>

        <div className="settings-panel-wrap">
          {activeSection === "account" && (
            <section
              className="settings-panel"
              id="settings-panel-account"
              role="tabpanel"
              aria-label="Account"
            >
              <div className="settings-panel-heading">
                <h2>Account</h2>
                <p>Signed-in account details</p>
              </div>

              {loading ? (
                <p className="settings-state" role="status">
                  Loading account...
                </p>
              ) : error ? (
                <p className="settings-state is-error" role="alert">
                  {error}
                </p>
              ) : (
                <div className="settings-account">
                  <div className="settings-avatar" aria-hidden="true">
                    {initial}
                  </div>
                  <div className="settings-account-info">
                    <strong>{name}</strong>
                    <span>
                      <Mail size={14} aria-hidden="true" />
                      {account?.email || "Email unavailable"}
                    </span>
                  </div>
                  <span className="settings-status">
                    <ShieldCheck size={14} aria-hidden="true" />
                    {account?.verified ? "Verified" : "Active"}
                  </span>
                </div>
              )}
            </section>
          )}

          {activeSection === "notifications" && (
            <section
              className="settings-panel"
              id="settings-panel-notifications"
              role="tabpanel"
              aria-label="Notifications"
            >
              <div className="settings-panel-heading">
                <h2>Notifications</h2>
                <p>Choose what deserves your attention</p>
              </div>
              <div className="settings-list">
                {[
                  ["messages", "New messages", "Messages from your contacts"],
                  ["mentions", "Mentions", "When someone mentions you"],
                  ["sounds", "Notification sounds", "Play sound for alerts"],
                ].map(([key, title, description]) => (
                  <div className="settings-row" key={key}>
                    <div>
                      <strong>{title}</strong>
                      <span>{description}</span>
                    </div>
                    <Toggle
                      checked={preferences[key]}
                      onChange={(value) => updatePreference(key, value)}
                      label={title}
                    />
                  </div>
                ))}
              </div>
            </section>
          )}

          {activeSection === "privacy" && (
            <section
              className="settings-panel"
              id="settings-panel-private"
              role="tabpanel"
              aria-label="Private settings"
            >
              <div className="settings-panel-heading">
                <h2>Privacy settings</h2>
                <p>Manage your activity in conversations</p>
              </div>
              <div className="settings-list">
                {[
                  [
                    "readReceipts",
                    "Read receipts",
                    "Show when messages are read",
                  ],
                  ["lastSeen", "Last seen", "Share your recent activity"],
                  [
                    "typingStatus",
                    "Typing status",
                    "Show while you are typing",
                  ],
                ].map(([key, title, description]) => (
                  <div className="settings-row" key={key}>
                    <div>
                      <strong>{title}</strong>
                      <span>{description}</span>
                    </div>
                    <Toggle
                      checked={preferences[key]}
                      onChange={(value) => updatePreference(key, value)}
                      label={title}
                    />
                  </div>
                ))}
              </div>
            </section>
          )}

          {activeSection === "visibility" && (
            <section
              className="settings-panel"
              id="settings-panel-visibility"
              role="tabpanel"
              aria-label="Contact visibility"
            >
              <div className="settings-panel-heading">
                <h2>Contact visibility</h2>
                <p>Decide who can see your presence</p>
              </div>
              <div
                className="settings-visibility"
                role="radiogroup"
                aria-label="Contact visibility"
              >
                {[
                  { id: "everyone", label: "Everyone", Icon: Eye },
                  { id: "contacts", label: "My contacts", Icon: UsersRound },
                  { id: "nobody", label: "Nobody", Icon: EyeOff },
                ].map(({ id, label, Icon }) => (
                  <button
                    type="button"
                    role="radio"
                    aria-checked={preferences.contactVisibility === id}
                    className={
                      preferences.contactVisibility === id ? "is-active" : ""
                    }
                    key={id}
                    onClick={() => updatePreference("contactVisibility", id)}
                  >
                    <Icon size={18} aria-hidden="true" />
                    <span>{label}</span>
                  </button>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </section>
  );
};

export default SettingsPage;
