import { useEffect, useState } from "react";
import {
  BarChart3,
  BookOpen,
  BriefcaseBusiness,
  Clock3,
  Eye,
  FileText,
  GraduationCap,
  Globe2,
  Heart,
  MapPin,
  MessageCircle,
  PenLine,
  Plus,
  UserRound,
} from "lucide-react";

import "../CSS/socialCSS/socialProfilePage.css";
import { useNavigate } from "react-router-dom";
import { fetchSocialPosts, createSocialPosts } from "../api/SocialPosts";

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

const postOptions = [
  {
    id: "create",
    label: "Create a post",
    description: "Share something new",
    Icon: Plus,
  },
  {
    id: "posts",
    label: "My posts",
    description: "See what you have shared",
    Icon: FileText,
  },
  {
    id: "activity",
    label: "Post activity",
    description: "Check engagement",
    Icon: BarChart3,
  },
];

const SocialProfilePage = ({ loginUser }) => {
  const [activeInfoTab, setActiveInfoTab] = useState("posts");
  const [activePostTab, setActivePostTab] = useState("posts");
  const [postMessage, setPostMessage] = useState("");
  const displayName = loginUser?.name?.trim() || "Community member";
  const location = loginUser?.location?.trim();
  const [isPublishing, setIsPublishing] = useState(false);
  const [publishError, setPublishError] = useState("");

  const [myPosts, setMyPosts] = useState([]);
  const [error, setError] = useState("");
  const [isLoadingPosts, setIsLoadingPosts] = useState(true);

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

  const navigate = useNavigate();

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

  const handlePublishPost = async (event) => {
    event.preventDefault();
    const message = postMessage.trim();
    if (!message) return;

    setIsPublishing(true);
    setPublishError("");

    try {
      await createSocialPosts(message);
      setPostMessage("");
      navigate("/");
    } catch (error) {
      setPublishError(
        error instanceof Error ? error.message : "Could not publish post.",
      );
    } finally {
      setIsPublishing(false);
    }
  };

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
        ) : activeInfoTab === "posts" ? (
          <>
            <div className="social-profile-page__section-heading">
              <p className="social-profile-page__section-kicker">
                Your social activity
              </p>
              <h2>Post details</h2>
            </div>

            <div
              className="social-profile-page__post-options"
              role="group"
              aria-label="Post sections"
            >
              {postOptions.map(({ id, label, description, Icon }) => (
                <button
                  className={`social-profile-page__option${activePostTab === id ? " is-active" : ""}`}
                  key={id}
                  type="button"
                  aria-pressed={activePostTab === id}
                  onClick={() => setActivePostTab(id)}
                >
                  <span className="social-profile-page__option-icon">
                    <Icon size={18} aria-hidden="true" />
                  </span>
                  <span className="social-profile-page__option-copy">
                    <strong>{label}</strong>
                    <small>{description}</small>
                  </span>
                </button>
              ))}
            </div>

            <div className="social-profile-page__post-content">
              {activePostTab === "create" ? (
                <>
                  <div className="social-profile-page__section-heading">
                    <p className="social-profile-page__section-kicker">
                      Share with everyone
                    </p>
                    <h3>Create a post</h3>
                  </div>
                  <form onSubmit={handlePublishPost}>
                    <label
                      className="social-profile-page__composer-label"
                      htmlFor="social-profile-post-message"
                    >
                      Your message
                    </label>
                    <textarea
                      className="social-profile-page__composer"
                      id="social-profile-post-message"
                      value={postMessage}
                      onChange={(event) => setPostMessage(event.target.value)}
                      maxLength={5000}
                      placeholder="What would you like to share?"
                      rows={5}
                    />
                    <div className="social-profile-page__composer-footer">
                      <span>{postMessage.length}/5000</span>
                      <button
                        className="social-profile-page__publish"
                        type="submit"
                        disabled={isPublishing || !postMessage.trim()}
                      >
                        <PenLine size={16} aria-hidden="true" />
                        {isPublishing ? "Posting..." : "Publish post"}
                      </button>
                    </div>
                    {publishError && <p role="alert">{publishError}</p>}
                  </form>
                </>
              ) : activePostTab === "posts" ? (
                <>
                  <div className="social-profile-page__section-heading">
                    <div>
                      <p className="social-profile-page__section-kicker">
                        Your writing
                      </p>
                      <h3>My posts</h3>
                    </div>
                    {!isLoadingPosts && !error && (
                      <span className="social-profile-page__post-count">
                        {myPosts.length}
                      </span>
                    )}
                  </div>
                  {isLoadingPosts ? (
                    <p className="social-profile-page__posts-status" role="status">
                      Loading your posts...
                    </p>
                  ) : error ? (
                    <p className="social-profile-page__posts-error" role="alert">
                      {error}
                    </p>
                  ) : myPosts.length === 0 ? (
                    renderEmptyState(
                      FileText,
                      "No posts yet",
                      "Posts you publish will appear here.",
                    )
                  ) : (
                    <div className="social-profile-page__posts-list">
                      {myPosts.map((post) => (
                        <article
                          className="social-profile-page__post-card"
                          key={post._id}
                        >
                          <header className="social-profile-page__post-header">
                            <span
                              className="social-profile-page__post-avatar"
                              aria-hidden="true"
                            >
                              {initials}
                            </span>
                            <div className="social-profile-page__post-author">
                              <strong>{displayName}</strong>
                              <time dateTime={post.createdAt}>
                                <Clock3 size={13} aria-hidden="true" />
                                {new Date(post.createdAt).toLocaleString()}
                              </time>
                            </div>
                            <span className="social-profile-page__post-visibility">
                              <Globe2 size={14} aria-hidden="true" />
                              Public
                            </span>
                          </header>
                          <p className="social-profile-page__post-message">
                            {post.postMessage}
                          </p>
                          <footer className="social-profile-page__post-footer">
                            <FileText size={15} aria-hidden="true" />
                            <span>Shared with the community</span>
                          </footer>
                        </article>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <>
                  <div className="social-profile-page__section-heading">
                    <p className="social-profile-page__section-kicker">
                      Reach and engagement
                    </p>
                    <h3>Post activity</h3>
                  </div>
                  <div className="social-profile-page__activity-cards">
                    <article className="social-profile-page__activity-card">
                      <Eye size={18} aria-hidden="true" />
                      <span>Views</span>
                      <strong>—</strong>
                    </article>
                    <article className="social-profile-page__activity-card">
                      <Heart size={18} aria-hidden="true" />
                      <span>Likes</span>
                      <strong>—</strong>
                    </article>
                    <article className="social-profile-page__activity-card">
                      <MessageCircle size={18} aria-hidden="true" />
                      <span>Comments</span>
                      <strong>—</strong>
                    </article>
                  </div>
                  <p className="social-profile-page__ui-note">
                    Post insights will appear here when activity tracking is
                    available.
                  </p>
                </>
              )}
            </div>
          </>
        ) : (
          <>
            <div className="social-profile-page__section-heading">
              <p className="social-profile-page__section-kicker">
                Profile information
              </p>
              <h2>
                {informationTabs.find((tab) => tab.id === activeInfoTab)?.label}
              </h2>
            </div>
            {renderEmptyState(
              informationTabs.find((tab) => tab.id === activeInfoTab)?.Icon ??
                UserRound,
              "No details added yet",
              "Information you add to this section will appear here.",
            )}
          </>
        )}
      </section>
    </section>
  );
};

export default SocialProfilePage;
