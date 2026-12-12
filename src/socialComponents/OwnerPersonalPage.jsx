import { useEffect, useMemo, useState } from "react";
import {
  BriefcaseBusiness,
  FileText,
  MapPin,
  Mail,
  Phone,
  UserRound,
  Users,
} from "lucide-react";

import { fetchSocialPosts } from "../api/SocialPosts";
import "../CSS/socialCSS/ownerPersonalPage.css";

const OwnerPersonalPage = ({ userId, loginUser }) => {
  const [allPosts, setAllPosts] = useState([]);
  const [isLoadingPosts, setIsLoadingPosts] = useState(true);
  const [postsError, setPostsError] = useState("");

  const isOwnProfile = Boolean(
    loginUser?.id && userId && String(loginUser.id) === String(userId),
  );

  useEffect(() => {
    let active = true;

    fetchSocialPosts()
      .then((loadedPosts) => {
        if (active) setAllPosts(loadedPosts);
      })
      .catch((error) => {
        if (active) {
          setPostsError(
            error instanceof Error ? error.message : "Unable to load posts.",
          );
        }
      })
      .finally(() => {
        if (active) setIsLoadingPosts(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const recentPosts = useMemo(
    () =>
      allPosts.filter((post) => {
        const ownerId = post.postOwnerId?._id ?? post.postOwnerId;
        return Boolean(userId) && String(ownerId) === String(userId);
      }),
    [allPosts, userId],
  );

  const ownerName =
    (isOwnProfile ? loginUser?.name : undefined) ??
    recentPosts[0]?.postOwnerId?.name ??
    "Community member";
  const displayName = ownerName.trim() || "Community member";
  const initials = displayName
    .split(/\s+/)
    .map((part) => part.charAt(0))
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const profileDetails = [
    { label: "Username", value: null, Icon: UserRound, unavailable: true },
    {
      label: "Email",
      value: isOwnProfile ? loginUser?.email : null,
      Icon: Mail,
      private: true,
    },
    {
      label: "Phone",
      value: isOwnProfile ? loginUser?.phoneNumber : null,
      Icon: Phone,
      private: true,
    },
    {
      label: "Location",
      value: isOwnProfile ? loginUser?.location : null,
      Icon: MapPin,
    },
    {
      label: "Profession",
      value: null,
      Icon: BriefcaseBusiness,
      unavailable: true,
    },
  ];

  return (
    <div className="owner-personal-page">
      <header className="owner-personal-page__cover">
        <div className="owner-personal-page__cover-orbit" aria-hidden="true" />
      </header>

      <section
        className="owner-personal-page__identity"
        aria-labelledby="owner-personal-name"
      >
        <div className="owner-personal-page__avatar" aria-hidden="true">
          {initials}
        </div>
        <div className="owner-personal-page__identity-copy">
          <p className="owner-personal-page__eyebrow">Member profile</p>
          <h1 id="owner-personal-name">{displayName}</h1>
          <p className="owner-personal-page__username">
            {isOwnProfile
              ? "Add a username to your profile"
              : "Community member"}
          </p>
        </div>
        <div className="owner-personal-page__profile-badge">
          <UserRound size={15} aria-hidden="true" />
          <span>{isOwnProfile ? "Your profile" : "Member"}</span>
        </div>
      </section>

      <section
        className="owner-personal-page__stats"
        aria-label="Profile statistics"
      >
        <article className="owner-personal-page__stat">
          <FileText size={18} aria-hidden="true" />
          <strong>{isLoadingPosts ? "…" : recentPosts.length}</strong>
          <span>Recent posts</span>
        </article>
        <article className="owner-personal-page__stat">
          <Users size={18} aria-hidden="true" />
          <strong>—</strong>
          <span>Followers</span>
        </article>
        <article className="owner-personal-page__stat">
          <Users size={18} aria-hidden="true" />
          <strong>—</strong>
          <span>Following</span>
        </article>
      </section>

      <div className="owner-personal-page__content">
        <section
          className="owner-personal-page__card owner-personal-page__about"
          aria-labelledby="owner-personal-about-title"
        >
          <div className="owner-personal-page__section-heading">
            <span className="owner-personal-page__section-icon">
              <UserRound size={18} aria-hidden="true" />
            </span>
            <div>
              <p className="owner-personal-page__section-label">Profile</p>
              <h2 id="owner-personal-about-title">Personal information</h2>
            </div>
          </div>

          <dl className="owner-personal-page__details">
            {profileDetails.map(
              ({ label, value, Icon, private: isPrivate, unavailable }) => (
                <div className="owner-personal-page__detail" key={label}>
                  <dt>
                    <Icon size={16} aria-hidden="true" />
                    {label}
                  </dt>
                  <dd>
                    {value?.trim() ||
                      (isPrivate && !isOwnProfile
                        ? "Private"
                        : unavailable
                          ? "Not available yet"
                          : "Not added yet")}
                  </dd>
                </div>
              ),
            )}
          </dl>

          <div className="owner-personal-page__professional">
            <div className="owner-personal-page__section-heading">
              <span className="owner-personal-page__section-icon">
                <BriefcaseBusiness size={18} aria-hidden="true" />
              </span>
              <div>
                <p className="owner-personal-page__section-label">Career</p>
                <h2>Professional journey</h2>
              </div>
            </div>
            <p className="owner-personal-page__muted">
              Professional details have not been added yet.
            </p>
          </div>
        </section>

        <section
          className="owner-personal-page__card owner-personal-page__recent"
          aria-labelledby="owner-personal-posts-title"
        >
          <div className="owner-personal-page__section-heading owner-personal-page__recent-heading">
            <span className="owner-personal-page__section-icon">
              <FileText size={18} aria-hidden="true" />
            </span>
            <div>
              <p className="owner-personal-page__section-label">Latest updates</p>
              <h2 id="owner-personal-posts-title">Recent posts</h2>
            </div>
            <span className="owner-personal-page__post-count">
              {isLoadingPosts ? "…" : recentPosts.length}
            </span>
          </div>

          {isLoadingPosts ? (
            <p className="owner-personal-page__status" role="status">
              Loading posts…
            </p>
          ) : postsError ? (
            <p className="owner-personal-page__error" role="alert">
              {postsError}
            </p>
          ) : recentPosts.length === 0 ? (
            <div className="owner-personal-page__empty-state">
              <span className="owner-personal-page__empty-icon">
                <FileText size={21} aria-hidden="true" />
              </span>
              <h3>No posts yet</h3>
              <p>Posts shared by this member will appear here.</p>
            </div>
          ) : (
            <div className="owner-personal-page__posts">
              {recentPosts.map((post) => (
                <article className="owner-personal-page__post" key={post._id}>
                  <p>{post.postMessage}</p>
                  <time dateTime={post.createdAt}>
                    {new Date(post.createdAt).toLocaleString()}
                  </time>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default OwnerPersonalPage;
