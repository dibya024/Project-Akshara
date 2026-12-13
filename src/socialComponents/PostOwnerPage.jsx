import { useState } from "react";
import {
  BadgeCheck,
  CalendarDays,
  Globe2,
  MessageCircle,
  Users,
} from "lucide-react";

import "../CSS/socialCSS/postOwnerPage.css";
import { useLocation } from "react-router-dom";

const PostOwnerPage = ({ userId, loginUser }) => {
  const [isFollowing, setIsFollowing] = useState(false);
  const [activeTab, setActiveTab] = useState("posts");

  const { state } = useLocation();
  const ownerName = state?.ownerName || "Community Member";

  return (
    <section className="post-owner-page" aria-labelledby="post-owner-title">
      <div className="post-owner-page__cover">
        <span className="post-owner-page__cover-label">A place to connect</span>
      </div>

      <div className="post-owner-page__identity">
        <div className="post-owner-page__avatar" aria-hidden="true">
          A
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

        <div className="post-owner-page__identity-copy">
          <div className="post-owner-page__name-row">
            <h1 className="post-owner-page__title" id="post-owner-title">
              {ownerName}
            </h1>
            <BadgeCheck
              className="post-owner-page__verified"
              size={20}
              aria-label="Verified community"
            />
          </div>
          <p className="post-owner-page__handle">@akshara-community</p>
          <p className="post-owner-page__bio">
            Welcome to Akshara. Explore, share your experience, and connect with
            the community.
          </p>
          <div className="post-owner-page__details">
            <span>
              <Users size={15} aria-hidden="true" />
              Community
            </span>
            <span>
              <Globe2 size={15} aria-hidden="true" />
              Public
            </span>
            <span>
              <CalendarDays size={15} aria-hidden="true" />
              Akshara on Social
            </span>
          </div>
        </div>
      </div>

      <div className="post-owner-page__body">
        <div className="post-owner-page__main">
          <div
            className="post-owner-page__tabs"
            role="tablist"
            aria-label="Community content"
          >
            <button
              className={`post-owner-page__tab${activeTab === "posts" ? " is-active" : ""}`}
              id="post-owner-posts-tab"
              type="button"
              role="tab"
              aria-selected={activeTab === "posts"}
              aria-controls="post-owner-tab-panel"
              onClick={() => setActiveTab("posts")}
            >
              Posts
            </button>
            <button
              className={`post-owner-page__tab${activeTab === "about" ? " is-active" : ""}`}
              id="post-owner-about-tab"
              type="button"
              role="tab"
              aria-selected={activeTab === "about"}
              aria-controls="post-owner-tab-panel"
              onClick={() => setActiveTab("about")}
            >
              About
            </button>
          </div>

          <div
            className="post-owner-page__tab-panel"
            id="post-owner-tab-panel"
            role="tabpanel"
            aria-labelledby={
              activeTab === "posts"
                ? "post-owner-posts-tab"
                : "post-owner-about-tab"
            }
          >
            {activeTab === "posts" ? (
              <article className="post-owner-page__post">
                <header className="post-owner-page__post-header">
                  <div
                    className="post-owner-page__post-avatar"
                    aria-hidden="true"
                  >
                    A
                  </div>
                  <div>
                    <p className="post-owner-page__post-author">
                      Akshara Community
                      <BadgeCheck size={15} aria-label="Verified community" />
                    </p>
                    <p className="post-owner-page__post-time">2 hours ago</p>
                  </div>
                </header>
                <div className="post-owner-page__post-content">
                  <p className="post-owner-page__greeting">Namaskar!</p>
                  <p>
                    Akshara welcomes you. Explore the features, share your
                    experience, and let us know what you think.
                  </p>
                </div>
                <div className="post-owner-page__post-footer">
                  <MessageCircle size={16} aria-hidden="true" />
                  <span>Community update</span>
                </div>
              </article>
            ) : (
              <section className="post-owner-page__about">
                <h2>About this community</h2>
                <p>
                  Akshara is a place to share ideas, discover features, and
                  connect with other members. Follow the community to keep up
                  with its latest updates.
                </p>
              </section>
            )}
          </div>
        </div>

        <aside className="post-owner-page__sidebar">
          <h2>Community details</h2>
          <p>
            Updates and conversations from the Akshara Community, all in one
            place.
          </p>
          <div className="post-owner-page__sidebar-detail">
            <Globe2 size={17} aria-hidden="true" />
            <span>Public community</span>
          </div>
        </aside>
      </div>
    </section>
  );
};

export default PostOwnerPage;
