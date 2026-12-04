import { useState } from "react";
import {
  ArrowRight,
  CalendarDays,
  MapPin,
  PenLine,
  UserRound,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

import "../socialCSS/socialProfilePage.css";

const SocialProfilePage = ({ currentUser = "Community member" }) => {
  const [activeTab, setActiveTab] = useState("activity");
  const navigate = useNavigate();
  const displayName = currentUser.trim() || "Community member";
  const initials = displayName
    .split(/\s+/)
    .map((part) => part.charAt(0))
    .join("")
    .slice(0, 2)
    .toUpperCase();
  const handle = displayName.toLowerCase().replace(/\s+/g, ".");

  return (
    <section
      className="social-profile-page"
      aria-labelledby="social-profile-title"
    >
      <header className="social-profile-page__cover">
        <div className="social-profile-page__cover-orbit" aria-hidden="true" />
        <div className="social-profile-page__cover-copy">
          <p className="social-profile-page__eyebrow">Your social space</p>
          <h1 id="social-profile-title">A profile that feels like you.</h1>
          <p>
            Share a little about yourself and keep your community close.
          </p>
        </div>
        <span className="social-profile-page__cover-monogram" aria-hidden="true">
          {initials}
        </span>
      </header>

      <section
        className="social-profile-page__identity"
        aria-labelledby="social-profile-name"
      >
        <div className="social-profile-page__avatar" aria-hidden="true">
          {initials}
        </div>
        <div className="social-profile-page__identity-copy">
          <p className="social-profile-page__identity-label">
            Member profile
          </p>
          <h2 id="social-profile-name">{displayName}</h2>
          <p className="social-profile-page__handle">@{handle}</p>
          <p className="social-profile-page__bio">
            Your profile is a place to share what matters to you, meet people,
            and tell your story in your own way.
          </p>
          <div className="social-profile-page__details">
            <span>
              <MapPin size={15} aria-hidden="true" />
              Add your location
            </span>
            <span>
              <CalendarDays size={15} aria-hidden="true" />
              Part of the Akshara community
            </span>
          </div>
        </div>
      </section>

      <div
        className="social-profile-page__tabs"
        role="tablist"
        aria-label="Profile sections"
      >
        <button
          className={`social-profile-page__tab${activeTab === "activity" ? " is-active" : ""}`}
          id="social-profile-activity-tab"
          type="button"
          role="tab"
          aria-selected={activeTab === "activity"}
          aria-controls="social-profile-tab-panel"
          onClick={() => setActiveTab("activity")}
        >
          Activity
        </button>
        <button
          className={`social-profile-page__tab${activeTab === "about" ? " is-active" : ""}`}
          id="social-profile-about-tab"
          type="button"
          role="tab"
          aria-selected={activeTab === "about"}
          aria-controls="social-profile-tab-panel"
          onClick={() => setActiveTab("about")}
        >
          About
        </button>
      </div>

      <div
        className="social-profile-page__tab-panel"
        id="social-profile-tab-panel"
        role="tabpanel"
        aria-labelledby={
          activeTab === "activity"
            ? "social-profile-activity-tab"
            : "social-profile-about-tab"
        }
      >
        {activeTab === "activity" ? (
          <section
            className="social-profile-page__activity"
            aria-labelledby="social-profile-activity-title"
          >
            <div className="social-profile-page__section-heading">
              <div>
                <p className="social-profile-page__section-kicker">
                  Your updates
                </p>
                <h2 id="social-profile-activity-title">Activity</h2>
              </div>
            </div>

            <div className="social-profile-page__empty-state">
              <span className="social-profile-page__empty-icon">
                <PenLine size={21} aria-hidden="true" />
              </span>
              <h3>Your story starts here.</h3>
              <p>
                Share a blog, a personal story, or an experience. Your writing
                will have a home on your profile.
              </p>
              <button
                className="social-profile-page__write-button"
                type="button"
                onClick={() =>
                  navigate("/social/owner-personal-page/akshar-community")
                }
              >
                Write your first post
                <ArrowRight size={16} aria-hidden="true" />
              </button>
            </div>
          </section>
        ) : (
          <section
            className="social-profile-page__about"
            aria-labelledby="social-profile-about-title"
          >
            <div className="social-profile-page__section-heading">
              <div>
                <p className="social-profile-page__section-kicker">
                  A little more about you
                </p>
                <h2 id="social-profile-about-title">About</h2>
              </div>
            </div>

            <article className="social-profile-page__about-card">
              <span className="social-profile-page__about-icon">
                <UserRound size={19} aria-hidden="true" />
              </span>
              <div>
                <h3>Introduction</h3>
                <p>
                  Add a few lines about your interests, background, or what
                  brings you to the Akshara community.
                </p>
              </div>
            </article>
            <div className="social-profile-page__about-prompt">
              <h3>Make this profile yours</h3>
              <p>
                Add your location, interests, and a short introduction to help
                people get to know you.
              </p>
            </div>
          </section>
        )}
      </div>
    </section>
  );
};

export default SocialProfilePage;
