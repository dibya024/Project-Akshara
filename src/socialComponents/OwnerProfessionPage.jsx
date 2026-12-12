import { useState, useEffect } from "react";

import {
  Award,
  BriefcaseBusiness,
  Building2,
  CalendarDays,
  GraduationCap,
  MapPin,
  Sparkles,
} from "lucide-react";

import { fetchSocialPosts } from "../api/SocialPosts";
import "../CSS/socialCSS/ownerProfessionPage.css";

const getPeriodLabel = (item) => {
  const start = item.startDate || item.startYear;
  const end = item.isCurrent ? "Present" : item.endDate || item.endYear;

  if (start && end) return `${start} - ${end}`;
  return start || end || "Dates not provided";
};

const OwnerProfessionPage = ({ userId, loginUser }) => {
  const [posts, setPosts] = useState([]);
  const [postError, setPostError] = useState("");

  const isOwnProfile = Boolean(
    loginUser?.id && userId && String(loginUser.id) === String(userId),
  );

  useEffect(() => {
    let active = true;

    fetchSocialPosts()
      .then((loadedPosts) => {
        if (active) setPosts(loadedPosts);
      })
      .catch((error) => {
        if (active) {
          setPostError(
            error instanceof Error
              ? error.message
              : "Unable to detect post information.",
          );
        }
      });
    return () => {
      active = false;
    };
  }, []);

  const postOwner = posts.find((post) => {
    const postId = post.postOwnerId?._id ?? post.postOwnerId;
    return userId && String(postId) === String(userId);
  });

  const postOwnerName = isOwnProfile
    ? loginUser?.name
    : postOwner?.postOwnerId?.name;

  const displayName = postOwnerName?.trim() || "Community member";
  const initials = displayName
    .split(/\s+/)
    .map((part) => part.charAt(0))
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const workExperience = Array.isArray(loginUser?.workExperience)
    ? loginUser.workExperience
    : [];
  const education = Array.isArray(loginUser?.education)
    ? loginUser.education
    : [];
  const skills = Array.isArray(loginUser?.skills) ? loginUser.skills : [];
  const profession = loginUser?.profession?.trim();
  const professionalSummary = loginUser?.professionalSummary?.trim();

  return (
    <section
      className="owner-profession-page"
      aria-labelledby="owner-profession-title"
    >
      <header className="owner-profession-page__cover">
        <div
          className="owner-profession-page__cover-orbit"
          aria-hidden="true"
        />
        <p className="owner-profession-page__cover-label">
          <BriefcaseBusiness size={15} aria-hidden="true" />
          Professional profile
        </p>
      </header>

      <section
        className="owner-profession-page__identity"
        aria-labelledby="owner-profession-title"
      >
        <div className="owner-profession-page__avatar" aria-hidden="true">
          {initials}
        </div>
        <div className="owner-profession-page__identity-copy">
          <p className="owner-profession-page__eyebrow">
            Career &amp; education
          </p>
          <h1 id="owner-profession-title">{displayName}</h1>
          <p className="owner-profession-page__headline">
            {profession || "Professional title not added"}
          </p>
        </div>
      </section>

      <div className="owner-profession-page__layout">
        <div className="owner-profession-page__main">
          <section
            className="owner-profession-page__card"
            aria-labelledby="owner-profession-experience-title"
          >
            <div className="owner-profession-page__section-heading">
              <span className="owner-profession-page__section-icon">
                <BriefcaseBusiness size={18} aria-hidden="true" />
              </span>
              <div>
                <p className="owner-profession-page__section-label">
                  Career history
                </p>
                <h2 id="owner-profession-experience-title">Work experience</h2>
              </div>
              <span className="owner-profession-page__count">
                {workExperience.length}
              </span>
            </div>

            {workExperience.length === 0 ? (
              <div className="owner-profession-page__empty-state">
                <BriefcaseBusiness size={21} aria-hidden="true" />
                <h3>No work experience added</h3>
                <p>Work roles and career details will appear here.</p>
              </div>
            ) : (
              <ol className="owner-profession-page__timeline">
                {workExperience.map((item, index) => (
                  <li
                    className={`owner-profession-page__timeline-item${item.isCurrent ? " is-current" : ""}`}
                    key={`${item.role}-${item.organization}-${index}`}
                  >
                    <span
                      className="owner-profession-page__timeline-marker"
                      aria-hidden="true"
                    />
                    <article className="owner-profession-page__experience">
                      <p className="owner-profession-page__period">
                        <CalendarDays size={14} aria-hidden="true" />
                        {getPeriodLabel(item)}
                      </p>
                      <h3>{item.role || "Role not specified"}</h3>
                      <p className="owner-profession-page__organization">
                        <Building2 size={15} aria-hidden="true" />
                        {item.organization || "Organization not specified"}
                      </p>
                      {item.description && (
                        <p className="owner-profession-page__description">
                          {item.description}
                        </p>
                      )}
                    </article>
                  </li>
                ))}
              </ol>
            )}
          </section>

          <section
            className="owner-profession-page__card"
            aria-labelledby="owner-profession-education-title"
          >
            <div className="owner-profession-page__section-heading">
              <span className="owner-profession-page__section-icon">
                <GraduationCap size={19} aria-hidden="true" />
              </span>
              <div>
                <p className="owner-profession-page__section-label">
                  Learning &amp; development
                </p>
                <h2 id="owner-profession-education-title">Education</h2>
              </div>
              <span className="owner-profession-page__count">
                {education.length}
              </span>
            </div>

            {education.length === 0 ? (
              <div className="owner-profession-page__empty-state owner-profession-page__empty-state--compact">
                <GraduationCap size={21} aria-hidden="true" />
                <h3>No education details added</h3>
                <p>Qualifications and institutions will appear here.</p>
              </div>
            ) : (
              <div className="owner-profession-page__education-list">
                {education.map((item, index) => (
                  <article
                    className="owner-profession-page__education-item"
                    key={`${item.qualification}-${item.institution}-${index}`}
                  >
                    <span className="owner-profession-page__education-icon">
                      <GraduationCap size={18} aria-hidden="true" />
                    </span>
                    <div>
                      <h3>
                        {item.qualification || "Qualification not specified"}
                      </h3>
                      <p>
                        {item.institution || "Institution not specified"}
                        {item.fieldOfStudy ? ` · ${item.fieldOfStudy}` : ""}
                      </p>
                      <span>{getPeriodLabel(item)}</span>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        </div>

        <aside className="owner-profession-page__sidebar">
          <section
            className="owner-profession-page__card"
            aria-labelledby="owner-profession-summary-title"
          >
            <div className="owner-profession-page__section-heading">
              <span className="owner-profession-page__section-icon">
                <Sparkles size={18} aria-hidden="true" />
              </span>
              <div>
                <p className="owner-profession-page__section-label">
                  Introduction
                </p>
                <h2 id="owner-profession-summary-title">About the work</h2>
              </div>
            </div>
            <p className="owner-profession-page__summary">
              {professionalSummary ||
                "A professional introduction has not been added yet."}
            </p>
          </section>

          <section
            className="owner-profession-page__card"
            aria-labelledby="owner-profession-skills-title"
          >
            <div className="owner-profession-page__section-heading">
              <span className="owner-profession-page__section-icon">
                <Award size={18} aria-hidden="true" />
              </span>
              <div>
                <p className="owner-profession-page__section-label">
                  Strengths
                </p>
                <h2 id="owner-profession-skills-title">
                  Skills &amp; expertise
                </h2>
              </div>
            </div>

            {skills.length === 0 ? (
              <p className="owner-profession-page__empty-note">
                Skills and areas of expertise have not been added yet.
              </p>
            ) : (
              <ul className="owner-profession-page__skills">
                {skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            )}
          </section>
        </aside>
      </div>
    </section>
  );
};

export default OwnerProfessionPage;
