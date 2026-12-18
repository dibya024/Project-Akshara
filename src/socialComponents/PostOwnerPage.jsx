import { useState } from "react";
import {
  CalendarDays,
  GraduationCap,
  Globe2,
  ShieldCheck,
  UserRound,
  Users,
  FileText,
} from "lucide-react";
import { useLocation } from "react-router-dom";

import "../CSS/socialCSS/postOwnerPage.css";

const personalDetails = [
  { label: "Age", value: "Not provided", Icon: CalendarDays },
  { label: "Gender", value: "Not provided", Icon: UserRound },
  { label: "Location", value: "Not provided", Icon: Globe2 },
];

const contactDetails = [
  { label: "Chat", value: "Not provided", Icon: CalendarDays },
  { label: "Email", value: "Not provided", Icon: UserRound },
  { label: "Messenger", value: "Not provided", Icon: Globe2 },
];

const PostOwnerPage = () => {
  const [isFollowing, setIsFollowing] = useState(false);
  const { state } = useLocation();
  const ownerName = state?.ownerName || "Community Member";
  const initials = ownerName
    .split(/\s+/)
    .map((part) => part.charAt(0))
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <section className="post-owner-page" aria-labelledby="post-owner-title">
      <div className="post-owner-page__cover" aria-hidden="true">
        <span className="post-owner-page__cover-label">OWNER PROFILE</span>
      </div>

      <header className="post-owner-page__identity">
        <div className="post-owner-page__avatar" aria-hidden="true">
          {initials}
        </div>

        <div className="post-owner-page__identity-copy">
          <p className="post-owner-page__identity-kicker">ACCOUNT PROFILE</p>
          <h1 className="post-owner-page__title" id="post-owner-title">
            <span>{ownerName}</span>
            <span
              className="post-owner-page__verification-badge"
              role="img"
              aria-label="Verification status unavailable"
              title="Verification status unavailable"
            >
              ?
            </span>
          </h1>
          <p className="post-owner-page__bio">
            Personal information and account details.
          </p>
        </div>

        <div className="post-owner-page__identity-actions">
          <button
            className={`post-owner-page__follow${isFollowing ? " is-following" : ""}`}
            type="button"
            aria-pressed={isFollowing}
            onClick={() => setIsFollowing((following) => !following)}
          >
            {isFollowing ? "Following" : "Follow"}
          </button>
        </div>
      </header>

      <main className="post-owner-page__body">
        <div className="post-owner-page__about">
          <header className="post-owner-page__about-heading">
            <div>
              <p className="post-owner-page__section-label">OWNER PROFILE</p>
              <h2>Profile information</h2>
              <p>
                Information provided by {ownerName}. Unavailable information is
                marked clearly.
              </p>
            </div>
            <span className="post-owner-page__about-icon">
              <UserRound size={20} aria-hidden="true" />
            </span>
          </header>

          <div className="post-owner-page__about-grid">
            <section className="post-owner-page__info-section post-owner-page__verification-section">
              <header className="post-owner-page__info-heading">
                <span className="post-owner-page__info-icon">
                  <ShieldCheck size={19} aria-hidden="true" />
                </span>
                <div>
                  <h3>Verification</h3>
                  <p>Account identity status</p>
                </div>
              </header>
              <div className="post-owner-page__verification-status">
                <span className="post-owner-page__status-indicator" />
                <strong>Information unavailable</strong>
              </div>``
              <div className="post-owner-page__verification-basis">
                <span>Verification basis</span>
                <strong>Not provided</strong>
              </div>
            </section>

            <section className="post-owner-page__info-section post-owner-page__account-section">
              <header className="post-owner-page__info-heading">
                <span className="post-owner-page__info-icon">
                  <Users size={19} aria-hidden="true" />
                </span>
                <div>
                  <h3>Account type</h3>
                  <p>How this account represents its owner</p>
                </div>
              </header>
              <strong className="post-owner-page__section-value">
                Not specified
              </strong>
              <p className="post-owner-page__section-note">
                Personal, business, or organisational
              </p>
            </section>

            <section
              className="owner-personal-page__stats"
              aria-label="Profile statistics"
            >
              <article className="owner-personal-page__stat">
                <FileText size={18} aria-hidden="true" />
                <strong>—</strong>
                <span>Account Activity</span>
              </article>
              <article className="owner-personal-page__stat">
                <Users size={18} aria-hidden="true" />
                <strong>—</strong>
                <span>Followers</span>
              </article>
              <article className="owner-personal-page__stat">
                <Users size={18} aria-hidden="true" />
                <strong>—</strong>
                <span>Followings</span>
              </article>
            </section>

            <section className="post-owner-page__info-section post-owner-page__personal-section">
              <header className="post-owner-page__info-heading">
                <span className="post-owner-page__info-icon">
                  <UserRound size={19} aria-hidden="true" />
                </span>
                <div>
                  <h3>Personal details</h3>
                  <p>Personal information shared by the owner</p>
                </div>
              </header>
              <div className="post-owner-page__personal-grid">
                {personalDetails.map(({ label, value, Icon }) => (
                  <article
                    className="post-owner-page__personal-detail"
                    key={label}
                  >
                    <span className="post-owner-page__personal-detail-icon">
                      <Icon size={17} aria-hidden="true" />
                    </span>
                    <span className="post-owner-page__personal-detail-copy">
                      <span>{label}</span>
                      <strong>{value}</strong>
                    </span>
                  </article>
                ))}
              </div>
            </section>

            <section className="post-owner-page__info-section post-owner-page__personal-section">
              <header className="post-owner-page__info-heading">
                <span className="post-owner-page__info-icon">
                  <UserRound size={19} aria-hidden="true" />
                </span>
                <div>
                  <h3>Contact details</h3>
                  <p>Contact information shared by the owner</p>
                </div>
              </header>
              <div className="post-owner-page__personal-grid">
                {contactDetails.map(({ label, value, Icon }) => (
                  <article
                    className="post-owner-page__personal-detail"
                    key={label}
                  >
                    <span className="post-owner-page__personal-detail-icon">
                      <Icon size={17} aria-hidden="true" />
                    </span>
                    <span className="post-owner-page__personal-detail-copy">
                      <span>{label}</span>
                      <strong>{value}</strong>
                    </span>
                  </article>
                ))}
              </div>
            </section>

            <section className="post-owner-page__info-section post-owner-page__education-section">
              <header className="post-owner-page__info-heading">
                <span className="post-owner-page__info-icon">
                  <GraduationCap size={19} aria-hidden="true" />
                </span>
                <div>
                  <h3>Education</h3>
                  <p>Academic background</p>
                </div>
              </header>
              <strong className="post-owner-page__section-value">
                Not provided
              </strong>
            </section>
          </div>
        </div>
      </main>
    </section>
  );
};

export default PostOwnerPage;
