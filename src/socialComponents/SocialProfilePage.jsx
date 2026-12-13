import { useEffect, useState } from "react";
import {
  BookOpen,
  BriefcaseBusiness,
  FileText,
  GraduationCap,
  MapPin,
  UserRound,
} from "lucide-react";

import { useNavigate } from "react-router-dom";

import "../CSS/socialCSS/socialProfilePage.css";
import { fetchSocialPosts } from "../api/SocialPosts";

const informationTabs = [
  { id: "personal", label: "Personal info", Icon: UserRound },
  { id: "posts", label: "Post details", Icon: FileText },
  {
    id: "professional",
    label: "Professional journey",
    Icon: BriefcaseBusiness,
  },
  { id: "education", label: "Education", Icon: GraduationCap },
  { id: "interests", label: "Interests", Icon: BookOpen },
];

const SocialProfilePage = ({
  loginUser,
  myPosts,
  setMyPosts,
  postMessage,
  setPostMessage,
  publishError,
  setPublishError,
  isPublishing,
  setIsPublishing,
  activePostTab,
  setActivePostTab,
  error,
  setError,
  isLoadingPosts,
  setIsLoadingPosts,
  setLeftBarItems,
}) => {
  const [activeInfoTab, setActiveInfoTab] = useState("personal");

  const displayName = loginUser?.name?.trim() || "Community member";
  const location = loginUser?.location?.trim();

  const navigate = useNavigate();

  useEffect(() => {
    if (activeInfoTab === "posts") {
      setLeftBarItems("Manage Your Posts");
      navigate("/manage-your-posts");
    }
  }, [activeInfoTab, navigate, setLeftBarItems]);

  useEffect(() => {
    let active = true;
    setError("");
    setIsLoadingPosts(true);

    fetchSocialPosts()
      .then((loadedPosts) => {
        if (active) {
          setMyPosts(
            loginUser?.id
              ? loadedPosts.filter(
                  (post) =>
                    String(post.postOwnerId?._id) === String(loginUser.id),
                )
              : [],
          );
        }
      })
      .catch((loadError) => {
        if (active) {
          setError(
            loadError instanceof Error
              ? loadError.message
              : "Unable to load posts.",
          );
        }
      })
      .finally(() => {
        if (active) setIsLoadingPosts(false);
      });

    return () => {
      active = false;
    };
  }, [loginUser?.id]);

  const initials = displayName
    .split(/\s+/)
    .map((part) => part.charAt(0))
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const accountDetails = [
    { label: "Full name", value: loginUser?.name },
    { label: "Email address", value: loginUser?.email },
    { label: "Date Of Birth", value: loginUser?.linkedIn },
    { label: "Location", value: location },
  ];

  const workExperience = Array.isArray(loginUser?.workExperience)
    ? loginUser.workExperience
    : [];
  const education = Array.isArray(loginUser?.education)
    ? loginUser.education
    : [];
  const interests = Array.isArray(loginUser?.interests)
    ? loginUser.interests
    : [];
  const skills = Array.isArray(loginUser?.skills) ? loginUser.skills : [];
  const profession = loginUser?.profession?.trim();
  const professionalSummary = loginUser?.professionalSummary?.trim();

  const renderEmptyState = (Icon, title, description) => (
    <div className="social-profile-page__empty-state">
      <span className="social-profile-page__empty-icon">
        <Icon size={20} aria-hidden="true" />
      </span>
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );

  return (
    <section
      className="social-profile-page"
      aria-labelledby="social-profile-name"
    >
      <div className="social-profile-page__cover" aria-hidden="true">
        <div className="social-profile-page__cover-orbit" />
      </div>

      <section
        className="social-profile-page__identity"
        aria-label="Profile identity"
      >
        <div className="social-profile-page__avatar" aria-hidden="true">
          {initials}
        </div>
        <div className="social-profile-page__identity-copy">
          <p className="social-profile-page__identity-label">Member profile</p>
          <h1 id="social-profile-name">{displayName}</h1>
          {location && (
            <p className="social-profile-page__location">
              <MapPin size={16} aria-hidden="true" />
              <span>{location}</span>
            </p>
          )}
        </div>
      </section>

      <section
        className="social-profile-page__information"
        aria-labelledby="social-profile-information-title"
      >
        <div className="social-profile-page__information-heading">
          <p className="social-profile-page__section-kicker">Your profile</p>
          <h2 id="social-profile-information-title">Profile information</h2>
        </div>
        <div
          className="social-profile-page__information-tabs"
          role="group"
          aria-label="Profile information sections"
        >
          {informationTabs.map(({ id, label, Icon }) => (
            <button
              className={`social-profile-page__information-tab social-profile-page__information-tab--${id}${activeInfoTab === id ? " is-active" : ""}`}
              key={id}
              type="button"
              aria-pressed={activeInfoTab === id}
              onClick={() => setActiveInfoTab(id)}
            >
              <Icon size={20} aria-hidden="true" />
              <span>{label}</span>
            </button>
          ))}
        </div>
      </section>

      <section
        className="social-profile-page__panel social-profile-page__details-panel"
        aria-live="polite"
      >
        {activeInfoTab === "personal" ? (
          <>
            <div className="social-profile-page__section-heading">
              <p className="social-profile-page__section-kicker">
                Account information
              </p>
              <h2>Personal info</h2>
            </div>
            <div className="social-profile-page__personal-grid">
              {accountDetails.map(({ label, value }) => (
                <article
                  className="social-profile-page__personal-item"
                  key={label}
                >
                  <span>{label}</span>
                  <strong>{value?.trim() || "Not added"}</strong>
                </article>
              ))}
            </div>
          </>
        ) : activeInfoTab === "posts" ? null : (
          <>
            <div className="social-profile-page__section-heading">
              <p className="social-profile-page__section-kicker">
                Profile information
              </p>
              <h2>
                {informationTabs.find((tab) => tab.id === activeInfoTab)?.label}
              </h2>
            </div>
            {activeInfoTab === "professional" &&
              (profession || professionalSummary || workExperience.length ||
              skills.length ? (
                <div className="social-profile-page__content-list">
                  {profession && (
                    <article className="social-profile-page__content-item">
                      <span>Professional title</span>
                      <strong>{profession}</strong>
                    </article>
                  )}
                  {professionalSummary && (
                    <article className="social-profile-page__content-item">
                      <span>About my work</span>
                      <p>{professionalSummary}</p>
                    </article>
                  )}
                  {skills.map((skill) => (
                    <span
                      className="social-profile-page__tag"
                      key={String(skill)}
                    >
                      {String(skill)}
                    </span>
                  ))}
                  {workExperience.map((item, index) => (
                    <article
                      className="social-profile-page__content-item"
                      key={`${item.role}-${item.organization}-${index}`}
                    >
                      <span>{item.organization || "Organization"}</span>
                      <strong>{item.role || "Role not specified"}</strong>
                      {item.description && <p>{item.description}</p>}
                    </article>
                  ))}
                </div>
              ) : (
                renderEmptyState(
                  BriefcaseBusiness,
                  "No professional details yet",
                  "Add your work experience and professional summary.",
                )
              ))}

            {activeInfoTab === "education" &&
              (education.length ? (
                <div className="social-profile-page__content-list">
                  {education.map((item, index) => (
                    <article
                      className="social-profile-page__content-item"
                      key={`${item.qualification}-${item.institution}-${index}`}
                    >
                      <span>{item.institution || "Institution"}</span>
                      <strong>
                        {item.qualification || "Qualification not specified"}
                      </strong>
                      {item.fieldOfStudy && <p>{item.fieldOfStudy}</p>}
                    </article>
                  ))}
                </div>
              ) : (
                renderEmptyState(
                  GraduationCap,
                  "No education details yet",
                  "Add your qualifications and institutions.",
                )
              ))}

            {activeInfoTab === "interests" &&
              (interests.length ? (
                <div className="social-profile-page__tag-list">
                  {interests.map((interest) => (
                    <span
                      className="social-profile-page__tag"
                      key={String(interest)}
                    >
                      {String(interest)}
                    </span>
                  ))}
                </div>
              ) : (
                renderEmptyState(
                  BookOpen,
                  "No interests added yet",
                  "Add topics and activities you enjoy.",
                )
              ))}
          </>
        )}
      </section>
    </section>
  );
};

export default SocialProfilePage;
