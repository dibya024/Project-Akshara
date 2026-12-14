import React, { useState, useEffect, useRef, useCallback } from "react";
import { useNavigate } from "react-router-dom";

import { LockKeyhole } from "lucide-react";

import {
  fetchSocialPostsPage,
  unlikeSocialPost,
  likeSocialPost,
  subscribeAcc,
  unsubscribeAcc,
} from "../api/SocialPosts";
import "../CSS/socialCSS/homeSocial.css";

import {
  Bell,
  Heart,
  Home,
  MessageCircle,
  Plus,
  Repeat2,
  Share2,
} from "lucide-react";

const HomeSocial = ({ loginUser, mediaMode, setMediaMode }) => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [loadingMore, setLoadingMore] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [actionErrors, setActionErrors] = useState({});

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

  const handlePostOwnerPage = (userId, ownerName) => {
    navigate(`/social/post-owner-page/${userId}`, { state: { ownerName } });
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

  const handleAddMyPost = () => {
    navigate("/manage-your-posts");
  };

  const handleSubscriptionBtn = () => {
    navigate("/manage-your-social-account");
  };

  const handlePostRelation = async (
    post,
    { action, stateKey, pendingKey, countKey, responseCountKey, add, remove },
  ) => {
    if (!loginUser?.id) {
      setActionErrors((current) => ({
        ...current,
        [post._id]: `Sign in to ${action} posts.`,
      }));
      return;
    }
    if (post[pendingKey]) return;

    setActionErrors((current) => ({ ...current, [post._id]: "" }));
    setPosts((current) =>
      current.map((item) =>
        item._id === post._id ? { ...item, [pendingKey]: true } : item,
      ),
    );
    try {
      const result = post[stateKey]
        ? await remove(post._id)
        : await add(post._id);

      setPosts((current) =>
        current.map((item) =>
          item._id === post._id
            ? {
                ...item,
                [stateKey]: result[stateKey],
                [countKey]: result[responseCountKey],
              }
            : item,
        ),
      );
    } catch (error) {
      setActionErrors((current) => ({
        ...current,
        [post._id]:
          error instanceof Error ? error.message : `Unable to ${action} post!`,
      }));
    } finally {
      setPosts((current) =>
        current.map((item) =>
          item._id === post._id ? { ...item, [pendingKey]: false } : item,
        ),
      );
    }
  };

  const handleLikeButton = (post) =>
    handlePostRelation(post, {
      action: "like",
      stateKey: "isLiked",
      pendingKey: "isLikePending",
      countKey: "likeCount",
      responseCountKey: "likeCount",
      add: likeSocialPost,
      remove: unlikeSocialPost,
    });

  const handleSubscribeButton = async (post) => {
    const ownerIdVal = post.postOwnerId?._id ?? post.postOwnerId;

    if (!ownerIdVal) {
      setActionErrors((current) => ({
        ...current,
        [post._id]: "Unable to identify account.",
      }));
      return;
    }

    if (!loginUser?.id) {
      setActionErrors((current) => ({
        ...current,
        [post._id]: "Sign in to subscribe account.",
      }));
      return;
    }
    if (post.isSubscribePending) return;

    const ownerId = String(ownerIdVal);
    const belongsToOwner = (item) =>
      String(item.postOwnerId?._id ?? item.postOwnerId) === ownerId;

    setActionErrors((current) => ({ ...current, [post._id]: "" }));
    setPosts((current) =>
      current.map((item) =>
        belongsToOwner(item) ? { ...item, isSubscribePending: true } : item,
      ),
    );
    try {
      const result = post.isSubscribed
        ? await unsubscribeAcc(ownerId)
        : await subscribeAcc(ownerId);

      setPosts((current) =>
        current.map((item) =>
          belongsToOwner(item)
            ? {
                ...item,
                isSubscribed: result.isSubscribed,
                subscribersCount: result.subscribersCount,
              }
            : item,
        ),
      );
    } catch (error) {
      setActionErrors((current) => ({
        ...current,
        [post._id]:
          error instanceof Error
            ? error.message
            : "Unable to update subscription to the account!",
      }));
    } finally {
      setPosts((current) =>
        current.map((item) =>
          belongsToOwner(item) ? { ...item, isSubscribePending: false } : item,
        ),
      );
    }
  };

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
                    onClick={() => {
                      if (ownerId) handlePostOwnerPage(String(ownerId), author);
                    }}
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
                <div className="post-meta">
                  <span className="post-timestamp">
                    {new Date(post.createdAt).toLocaleString()}
                  </span>

                  {ownerId === loginUser?.id ? (
                    <button
                      className="account-subscriptions"
                      onClick={handleSubscriptionBtn}
                    >
                      Subscriptions
                    </button>
                  ) : (
                    <button
                      className={`post-action post-action-subscribe${post.isSubscribed ? " is-subscribed" : ""}`}
                      type="button"
                      disabled={post.isSubscribePending}
                      aria-pressed={post.isSubscribed}
                      onClick={() => handleSubscribeButton(post)}
                    >
                      <Bell
                        size={18}
                        fill={post.isSubscribed ? "currentColor" : "none"}
                      />
                      <span aria-label={`${post.subscribersCount} subscribes`}>
                        {post.subscribersCount}
                      </span>
                      <span>
                        {post.isSubscribed ? "Subscribed" : "Subscribe"}
                      </span>
                    </button>
                  )}
                </div>

                <div className="post-actions" aria-label="Post actions">
                  <button
                    className={`post-action post-action-like${post.isLiked ? " is-liked" : ""}`}
                    type="button"
                    disabled={post.isLikePending}
                    aria-pressed={post.isLiked}
                    onClick={() => handleLikeButton(post)}
                  >
                    <Heart
                      size={18}
                      fill={post.isLiked ? "currentColor" : "none"}
                    />
                    <span aria-label={`${post.likeCount} likes`}>
                      {post.likeCount}
                    </span>
                    <span>{post.isLiked ? "Liked" : "Like"}</span>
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
                {actionErrors[post._id] && (
                  <p role="alert">{actionErrors[post._id]}</p>
                )}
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
          <LockKeyhole />
          <span>Private</span>
        </button>
      </footer>
    </div>
  );
};

export default HomeSocial;
