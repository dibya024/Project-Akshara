import React, { useState, useEffect, useRef, useCallback } from "react";
import { useNavigate } from "react-router-dom";

import { LockKeyhole } from "lucide-react";

import { fetchSocialPostsPage, createSocialPosts } from "../api/SocialPosts";
import "../CSS/socialCSS/homeSocial.css";

import {
  Heart,
  Home,
  MessageCircle,
  Plus,
  Repeat2,
  Share2,
} from "lucide-react";

const HomeSocial = ({ mediaMode, setMediaMode }) => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [loadingMore, setLoadingMore] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  const sentinelRef = useRef(null);
  const cursorRef = useRef(null);
  const hasMoreRef = useRef(true);
  const reqInFlightRef = useRef(false);
  const hasLoadedPageRef = useRef(false);
  const feedRef = useRef(null);

  const navigate = useNavigate();

  const changeMediaModeToPrivate = () => {
    if (!mediaMode) {
      setMediaMode(true);
    }
  };

  const loadMore = useCallback(async () => {
    if (reqInFlightRef.current || !hasMoreRef.current) return;

    reqInFlightRef.current = true;
    setError("");

    if (hasLoadedPageRef.current) {
      setLoadingMore(true);
    }

    try {
      const page = await fetchSocialPostsPage(cursorRef.current);

      setPosts((current) => {
        const loadedIds = new Set(current.map((post) => post._id));
        return [
          ...current,
          ...page.posts.filter((post) => !loadedIds.has(post._id)),
        ];
      });
      cursorRef.current = page.nextCursor;
      hasMoreRef.current = Boolean(page.nextCursor);
      setHasMore(hasMoreRef.current);
    } catch (loadError) {
      setError(
        loadError instanceof Error
          ? loadError.message
          : "Unable to load posts!",
      );
    } finally {
      hasLoadedPageRef.current = true;
      reqInFlightRef.current = false;
      setLoading(false);
      setLoadingMore(false);
    }
  }, []);

  useEffect(() => {
    loadMore();
  }, [loadMore]);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) loadMore();
      },
      { rootMargin: "250px 0px" },
    );

    observer.observe(sentinel);

    return () => observer.disconnect();
  }, [loadMore]);

  const handlePostOwnerPage = () => {
    navigate("/social/post-owner/akshar-community");
  };

  const handleProfessionalStatusPage = (userId) => {
    navigate(`/social/owner-professional-page/${userId}`);
  };

  const handlePersonalStatusPage = (userId) => {
    navigate(`/social/owner-personal-page/${userId}`);
  };

  const handleHomeClick = () => {
    feedRef.current?.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleAddMyPost= () => {
    navigate("/mySocialProfile")
  }

  return (
    <div className="social-home-page">
      <div className="home-social-contents" ref={feedRef}>
        {loading && <p role="status">Loading posts...</p>}
        {!loading && !error && posts.length === 0 && <p>No posts yet.</p>}

        {!loading &&
          posts.map((post) => {
            const author = post.postOwnerId?.name || "Community member";
            const ownerId = post.postOwnerId?._id ?? post.postOwnerId;

            return (
              <article className="each-content" key={post._id}>
                <div className="post-owner">
                  <button
                    className="professional-status cursor-pointer transition-transform-duration-900 ease-in-out hover:scale-101"
                    onClick={() => {
                      if (ownerId)
                        handleProfessionalStatusPage(String(ownerId));
                    }}
                    aria-hidden="true"
                  >
                    D
                  </button>
                  <button
                    className="post-author-details"
                    onClick={handlePostOwnerPage}
                  >
                    <span className="post-author-name">{author}</span>
                  </button>
                  <button
                    className="profile-image"
                    aria-hidden="true"
                    onClick={() => {
                      if (ownerId) handlePersonalStatusPage(String(ownerId));
                    }}
                  >
                    O
                  </button>
                </div>

                <div className="post-content-area">
                  <p>{post.postMessage}</p>
                </div>
                <span className="post-timestamp">
                  {new Date(post.createdAt).toLocaleString()}
                </span>

                <div className="post-actions" aria-label="Post actions">
                  <button
                    className="post-action post-action-like"
                    type="button"
                  >
                    <Heart size={18} />
                    <span>Like</span>
                  </button>
                  <button className="post-action" type="button">
                    <MessageCircle size={18} />
                    <span>Comment</span>
                  </button>
                  <button className="post-action" type="button">
                    <Share2 size={18} />
                    <span>Share</span>
                  </button>
                  <button className="post-action" type="button">
                    <Repeat2 size={18} />
                    <span>Reshare</span>
                  </button>
                </div>
              </article>
            );
          })}

        <div ref={sentinelRef} aria-hidden="true" />
        {loadingMore && <p role="status">Loading more posts...</p>}

        {error && (
          <div role="alert">
            <p>{error}</p>
            <button type="button" onClick={loadMore}>
              Retry
            </button>
          </div>
        )}

        {!loading && !hasMore && posts.length > 0 && (
          <p>You are all caught up for today.</p>
        )}
      </div>

      <footer className="home-social-footer">
        <button
          className="social-footer-button social-footer-button--active"
          type="button"
          aria-label="Social home"
          onClick={handleHomeClick}
        >
          <Home size={21} />
          <span>Home</span>
        </button>

        <button
          className="social-footer-create"
          type="button"
          aria-label="Create a post"
          onClick={handleAddMyPost}
        >
          <Plus size={24} />
        </button>

        <button
          className="social-footer-button"
          type="button"
          onClick={changeMediaModeToPrivate}
        >
          <LockKeyhole/>
          <span>Private</span>
        </button>
      </footer>
    </div>
  );
};

export default HomeSocial;
