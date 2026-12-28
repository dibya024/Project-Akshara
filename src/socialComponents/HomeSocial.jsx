import React, { useState, useEffect, useRef, useCallback } from "react";
import { useNavigate } from "react-router-dom";

import { LockKeyhole } from "lucide-react";

import { fetchSocialPostsPage } from "../api/SocialPosts";

import SocialPostFrame from "./SocialPostFrame";
import "../CSS/socialCSS/homeSocial.css";

import { Home, Plus } from "lucide-react";

const HomeSocial = ({
  loginUser,
  mediaMode,
  setMediaMode,
  isLoggedin,
  setShowLogoutPage,
}) => {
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
    setShowLogoutPage(true);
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
      const postsWithLikeState = page.posts.map((post) => ({
        ...post,
        likeCount: post.likes?.length ?? 0,
        isLiked:
          post.likes?.some((id) => String(id) === String(loginUser?.id)) ??
          false,
        isLikePending: false,

        subscribersCount: post.postOwnerId.subscribers?.length ?? 0,
        isSubscribed:
          post.postOwnerId.subscribers?.some(
            (id) => String(id) === String(loginUser?.id),
          ) ?? false,
        isSubscriberPending: false,
      }));

      setPosts((current) => {
        const loadedIds = new Set(current.map((post) => post._id));
        return [
          ...current,
          ...postsWithLikeState.filter((post) => !loadedIds.has(post._id)),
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
  }, [loginUser?.id]);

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

  const handleHomeClick = () => {
    feedRef.current?.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleAddMyPost = () => {
    if (isLoggedin) {
      navigate("/manage-your-posts");
    } else {
      window.alert("Please log in to create a post.");
    }
  };

  return (
    <div className="social-home-page">
      <div className="home-social-contents" ref={feedRef}>
        {loading && <p role="status">Loading posts...</p>}
        {!loading && !error && posts.length === 0 && <p>No posts yet.</p>}

        <SocialPostFrame
          isLoggedin={isLoggedin}
          loginUser={loginUser}
          posts={posts}
          setPosts={setPosts}
          loading={loading}
        />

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
          <LockKeyhole />
          <span>Private</span>
        </button>
      </footer>
    </div>
  );
};

export default HomeSocial;
