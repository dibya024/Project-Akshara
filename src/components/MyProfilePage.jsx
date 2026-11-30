
import {
  CalendarDays,
  Mail,
  MapPin,
  Phone,
  UserRound,
  ShieldCheck,
} from "lucide-react";

import "../CSS/myProfilePage.css";

const profileDetails = [
  {
    label: "Email address",
    value: "Not added yet",
    Icon: Mail,
  },
  {
    label: "Phone number",
    value: "Not added yet",
    Icon: Phone,
  },
  {
    label: "Location",
    value: "Not added yet",
    Icon: MapPin,
  },
  {
    label: "Member since",
    value: "Member",
    Icon: CalendarDays,
  },
];

const MyProfilePage = () => {
  return (
    <main className="my-profile-page">

      {/* PAGE HEADER */}
      <header className="my-profile-header">
        <div>
          <p className="my-profile-eyebrow">ACCOUNT OVERVIEW</p>
          <h1 className="my-profile-title">My Profile</h1>
          <p className="my-profile-description">
            Manage your identity and personal information.
          </p>
        </div>
      </header>

      {/* PROFILE IDENTITY */}
      <section className="my-profile-card my-profile-identity-card">
        <div className="my-profile-identity">

          <div className="my-profile-avatar">
            <UserRound size={38} strokeWidth={1.6} />
          </div>

          <div className="my-profile-identity-copy">
            <div className="my-profile-name-row">
              <h2 className="my-profile-name">Your Name</h2>
              <span className="my-profile-member-badge">
                <ShieldCheck size={13} />
                Member
              </span>
            </div>

            <p className="my-profile-username">@username</p>

            <p className="my-profile-bio">
              Add a short introduction to let people know
              a little about you.
            </p>
          </div>

        </div>

        <div className="my-profile-identity-decoration">
          <span>AKSHARA</span>
          <span className="my-profile-decoration-dot" />
        </div>
      </section>

      {/* PROFILE CONTENT */}
      <div className="my-profile-grid">

        {/* PROFILE DETAILS */}
        <section className="my-profile-card my-profile-details-card">

          <div className="my-profile-section-header">
            <div>
              <p className="my-profile-section-eyebrow">
                PERSONAL INFORMATION
              </p>
              <h2 className="my-profile-section-title">
                Profile details
              </h2>
            </div>
          </div>

          <div className="my-profile-details">
            {profileDetails.map(({ label, value, Icon }) => (
              <div key={label} className="my-profile-detail">

                <div className="my-profile-detail-icon">
                  <Icon size={19} strokeWidth={1.7} />
                </div>

                <div className="my-profile-detail-copy">
                  <p className="my-profile-detail-label">
                    {label}
                  </p>

                  <p className="my-profile-detail-value">
                    {value}
                  </p>
                </div>

              </div>
            ))}
          </div>
        </section>

        {/* PROFILE STATUS */}
        <aside className="my-profile-card my-profile-status-card">

          <div className="my-profile-status-top">
            <div className="my-profile-status-icon">
              <ShieldCheck size={21} />
            </div>

            <span className="my-profile-status-indicator">
              Active
            </span>
          </div>

          <p className="my-profile-section-eyebrow">
            ACCOUNT STATUS
          </p>

          <h2 className="my-profile-section-title">
            You're all set.
          </h2>

          <p className="my-profile-status-description">
            Your Akshara account is active. Complete your
            profile information to help other members
            recognize and connect with you.
          </p>

          <div className="my-profile-status-divider" />

          <div className="my-profile-status-footer">
            <span className="my-profile-status-dot" />
            <span>Your account is currently active</span>
          </div>

        </aside>

      </div>
    </main>
  );
};

export default MyProfilePage;
