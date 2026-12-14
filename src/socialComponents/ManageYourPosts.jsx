import React, {useState} from "react";

import {
  Eye,
  Clock3,
  MessageCircle,
  Globe2,
  Heart,
  PenLine,
  FileText,
  Plus,
  BarChart3,
  Repeat2,
  Share2,
  Users,
} from "lucide-react";

import { createSocialPosts } from "../api/SocialPosts";
import { useNavigate } from "react-router-dom";

import "../CSS/socialCSS/manageYourPosts.css";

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

const ManageYourPosts = ({
  loginUser,
  myPosts,
  postMessage,
  setPostMessage,
  publishError,
  setPublishError,
  isPublishing,
  setIsPublishing,
  activePostTab,
  setActivePostTab,
  error,
  isLoadingPosts,
}) => {
  const navigate = useNavigate();
  const displayName = loginUser?.name?.trim() || "Community member";

  const initials = displayName
    .split(/\s+/)
    .map((part) => part.charAt(0))
    .join("")
    .slice(0, 2)
    .toUpperCase();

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

  return (
    <section className="manage-posts" aria-labelledby="manage-posts-title">
      <header className="manage-posts__hero">
        <div className="manage-posts__hero-copy">
          <p className="manage-posts__eyebrow">Social workspace</p>
          <h1 id="manage-posts-title">Manage your posts</h1>
          <p>
            Create posts, review what you have shared, and keep track of your
            activity.
          </p>
        </div>
        <div className="manage-posts__summary" aria-label="Published posts">
          <span className="manage-posts__summary-icon">
            <FileText size={19} aria-hidden="true" />
          </span>
          <span>
            <strong>{myPosts.length}</strong>
            <small>Published posts</small>
          </span>
        </div>
      </header>

      <section className="manage-posts__workspace" aria-label="Post management">
        <div className="manage-posts__workspace-heading">
          <div>
            <p className="manage-posts__eyebrow">Your content</p>
            <h2>Post management</h2>
          </div>
          <span className="manage-posts__workspace-note">
            Manage your social presence
          </span>
        </div>

        <div
          className="manage-posts__options"
          role="group"
          aria-label="Post sections"
        >
          {postOptions.map(({ id, label, description, Icon }) => (
            <button
              className={`manage-posts__option${activePostTab === id ? " is-active" : ""}`}
              key={id}
              type="button"
              aria-pressed={activePostTab === id}
              onClick={() => setActivePostTab(id)}
            >
              <span className="manage-posts__option-icon">
                <Icon size={19} aria-hidden="true" />
              </span>
              <span className="manage-posts__option-copy">
                <strong>{label}</strong>
                <small>{description}</small>
              </span>
            </button>
          ))}
        </div>

        <div className="manage-posts__content" aria-live="polite">
          {activePostTab === "create" ? (
            <section aria-labelledby="manage-posts-create-title">
              <div className="manage-posts__content-heading">
                <div>
                  <p className="manage-posts__eyebrow">Share with everyone</p>
                  <h2 id="manage-posts-create-title">Create a post</h2>
                  <p>Write something for your community.</p>
                </div>
                <span className="manage-posts__heading-icon">
                  <PenLine size={19} aria-hidden="true" />
                </span>
              </div>
              <form
                className="manage-posts__composer-form"
                onSubmit={handlePublishPost}
              >
                <label
                  className="manage-posts__composer-label"
                  htmlFor="social-profile-post-message"
                >
                  Your message
                </label>
                <textarea
                  className="manage-posts__composer"
                  id="social-profile-post-message"
                  value={postMessage}
                  onChange={(event) => setPostMessage(event.target.value)}
                  maxLength={5000}
                  placeholder="What would you like to share?"
                  rows={6}
                />
                <div className="manage-posts__composer-footer">
                  <span>{postMessage.length}/5000 characters</span>
                  <button
                    className="manage-posts__publish"
                    type="submit"
                    disabled={isPublishing || !postMessage.trim()}
                  >
                    <PenLine size={16} aria-hidden="true" />
                    {isPublishing ? "Posting..." : "Publish post"}
                  </button>
                </div>
                {publishError && (
                  <p className="manage-posts__alert" role="alert">
                    {publishError}
                  </p>
                )}
              </form>
            </section>
          ) : activePostTab === "posts" ? (
            <section aria-labelledby="manage-posts-list-title">
              <div className="manage-posts__content-heading">
                <div>
                  <p className="manage-posts__eyebrow">Your writing</p>
                  <h2 id="manage-posts-list-title">My posts</h2>
                  <p>Posts you have shared with the community.</p>
                </div>
                {!isLoadingPosts && !error && (
                  <span className="manage-posts__post-count">
                    {myPosts.length} {myPosts.length === 1 ? "post" : "posts"}
                  </span>
                )}
              </div>
              {isLoadingPosts ? (
                <p className="manage-posts__status" role="status">
                  Loading your posts...
                </p>
              ) : error ? (
                <p className="manage-posts__alert" role="alert">
                  {error}
                </p>
              ) : myPosts.length === 0 ? (
                <div className="manage-posts__empty-state">
                  <span className="manage-posts__empty-icon">
                    <FileText size={21} aria-hidden="true" />
                  </span>
                  <h3>No posts yet</h3>
                  <p>Posts you publish will appear here.</p>
                </div>
              ) : (
                <div className="manage-posts__posts-list">
                  {myPosts.map((post) => {
                    const postMetrics = [
                      {
                        label: "Likes",
                        value: post.likes?.length ?? 0,
                        Icon: Heart,
                      },
                      {
                        label: "Subscribers",
                        value: post.postOwnerId?.subscribers?.length ?? "—",
                        Icon: Users,
                      },
                      {
                        label: "Comments",
                        value: post.comments?.length ?? "—",
                        Icon: MessageCircle,
                      },
                      {
                        label: "Reshares",
                        value: post.reshares?.length ?? "—",
                        Icon: Repeat2,
                      },
                      {
                        label: "Shares",
                        value: post.shares?.length ?? "—",
                        Icon: Share2,
                      },
                    ];

                    return (
                      <article
                        className="manage-posts__post-card"
                        key={post._id}
                      >
                        <header className="manage-posts__post-header">
                          <span
                            className="manage-posts__post-avatar"
                            aria-hidden="true"
                          >
                            {initials}
                          </span>
                          <div className="manage-posts__post-author">
                            <strong>{displayName}</strong>
                            <time dateTime={post.createdAt}>
                              <Clock3 size={13} aria-hidden="true" />
                              {new Date(post.createdAt).toLocaleString()}
                            </time>
                          </div>
                          <span className="manage-posts__post-visibility">
                            <Globe2 size={14} aria-hidden="true" />
                            Public
                          </span>
                        </header>
                        <p className="manage-posts__post-message">
                          {post.postMessage}
                        </p>
                        <div
                          className="manage-posts__post-metrics"
                          role="group"
                          aria-label="Post engagement"
                        >
                          {postMetrics.map(({ label, value, Icon }) => (
                            <div
                              className="manage-posts__post-metric"
                              key={label}
                            >
                              <Icon size={15} aria-hidden="true" />
                              <span>{label}</span>
                              <strong>{value}</strong>
                            </div>
                          ))}
                        </div>
                        <footer className="manage-posts__post-footer">
                          <FileText size={15} aria-hidden="true" />
                          <span>Shared with the community</span>
                        </footer>
                      </article>
                    );
                  })}
                </div>
              )}
            </section>
          ) : (
            <section aria-labelledby="manage-posts-activity-title">
              <div className="manage-posts__content-heading">
                <div>
                  <p className="manage-posts__eyebrow">Reach and engagement</p>
                  <h2 id="manage-posts-activity-title">Post activity</h2>
                  <p>A quick look at how your posts are performing.</p>
                </div>
              </div>
              <div className="manage-posts__activity-cards">
                <article className="manage-posts__activity-card">
                  <Eye size={19} aria-hidden="true" />
                  <span>Views</span>
                  <strong>—</strong>
                </article>
                <article className="manage-posts__activity-card">
                  <Heart size={19} aria-hidden="true" />
                  <span>Likes</span>
                  <strong>—</strong>
                </article>
                <article className="manage-posts__activity-card">
                  <MessageCircle size={19} aria-hidden="true" />
                  <span>Comments</span>
                  <strong>—</strong>
                </article>
              </div>
              <p className="manage-posts__note">
                Post insights will appear here when activity tracking is
                available.
              </p>
            </section>
          )}
        </div>
      </section>
    </section>
  );
};

export default ManageYourPosts;
