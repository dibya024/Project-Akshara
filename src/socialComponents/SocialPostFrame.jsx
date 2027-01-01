import { useState, useEffect, useRef } from "react";

import {
  unlikeSocialPost,
  likeSocialPost,
  subscribeAcc,
  unsubscribeAcc,
  viewsCountPost,
} from "../api/SocialPosts";

import {
  Bell,
  BriefcaseBusiness,
  Check,
  Heart,
  MessageCircle,
  Repeat2,
  Share2,
  TriangleAlert,
  UserRound,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

import "../CSS/socialCSS/socialPostFrame.css";

const SocialPostFrame = ({
  isLoggedin,
  loginUser,
  posts,
  setPosts,
  loading,
}) => {
  const [actionErrors, setActionErrors] = useState({});

  const navigate = useNavigate();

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

  const handleLikeButton = (post) => {
    if (!isLoggedin) {
      window.alert("Login to continue!");
      return;
    }
    handlePostRelation(post, {
      action: "like",
      stateKey: "isLiked",
      pendingKey: "isLikePending",
      countKey: "likeCount",
      responseCountKey: "likeCount",
      add: likeSocialPost,
      remove: unlikeSocialPost,
    });
  };

  const handleSubscribeButton = async (post) => {
    if (!isLoggedin) {
      window.alert("Login to continue!");
      return;
    }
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

  const handlePostOwnerPage = (userId, ownerName) => {
    if (!isLoggedin) {
      window.alert("Login to continue!");
      return;
    }
    navigate(`/social/post-owner-page/${userId}`, { state: { ownerName } });
  };

  const handleProfessionalStatusPage = (userId) => {
    if (!isLoggedin) {
      window.alert("Login to continue!");
      return;
    }
    navigate(`/social/owner-professional-page/${userId}`);
  };

  const handlePersonalStatusPage = (userId) => {
    if (!isLoggedin) {
      window.alert("Login to continue!");
      return;
    }
    navigate(`/social/owner-personal-page/${userId}`);
  };

  const handleSubscriptionBtn = () => {
    if (!isLoggedin) {
      window.alert("Login to continue!");
      return;
    }
    navigate("/manage-your-social-account");
  };

  const viewedPostIds = useRef(new Set());

  useEffect(() => {
    if (loading) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting || entry.intersectionRatio < 0.5) return;

          const postId = entry.target.dataset.postId;
          if (!postId || viewedPostIds.current.has(postId)) return;

          viewedPostIds.current.add(postId);
          observer.unobserve(entry.target);

          viewsCountPost(postId).catch((error) => {
            viewedPostIds.current.delete(postId);
            setActionErrors((current) => ({
              ...current,
              [postId]:
                error instanceof Error
                  ? error.message
                  : "Unable to recoed post view.",
            }));
          });
        });
      },
      { threshold: 0.5 },
    );

    document
      .querySelectorAll(".each-content[data-post-id]")
      .forEach((post) => observer.observe(post));

    return () => observer.disconnect();
  }, [loading, posts]);

  return (
    <>
      {!loading &&
        posts.map((post) => {
          const author = post.postOwnerId?.name || "Community member";
          const authorInitials = author
            .split(/\s+/)
            .filter(Boolean)
            .slice(0, 2)
            .map((part) => part.charAt(0))
            .join("")
            .toUpperCase();
          const ownerId = post.postOwnerId?._id ?? post.postOwnerId;

          return (
            <article
              className="each-content"
              key={post._id}
              data-post-id={post._id}
            >
              <div className="post-owner">
                <button
                  className="professional-status cursor-pointer transition-transform-duration-900 ease-in-out hover:scale-101"
                  type="button"
                  aria-label={`View ${author}'s professional profile`}
                  onClick={() => {
                    if (ownerId) handleProfessionalStatusPage(String(ownerId));
                  }}
                >
                  <BriefcaseBusiness size={17} aria-hidden="true" />
                </button>
                <button
                  className="post-author-details"
                  onClick={() => {
                    if (ownerId) handlePostOwnerPage(String(ownerId), author);
                  }}
                >
                  <div className="post-author-identity">
                    <span className="post-author-name">
                      {isLoggedin ? (
                        ownerId && ownerId === loginUser?.id ? (
                          <span className="text-yellow-500">Me</span>
                        ) : (
                          author
                        )
                      ) : (
                        author
                      )}
                    </span>
                    <span
                      className={`post-verification-status ${
                        post.postOwnerId?.verified
                          ? "is-verified"
                          : "is-unverified"
                      }`}
                    >
                      <span
                        className="post-verification-indicator"
                        aria-hidden="true"
                      >
                        {post.postOwnerId?.verified ? (
                          <Check size={12} strokeWidth={3} aria-hidden="true" />
                        ) : (
                          <TriangleAlert
                            size={12}
                            strokeWidth={2.5}
                            aria-hidden="true"
                          />
                        )}
                      </span>
                      {/* <span>
                        {post.postOwnerId?.verified ? "Verified" : "Pending"}
                      </span> */}
                    </span>
                  </div>
                </button>
                <button
                  className="profile-image"
                  type="button"
                  aria-label={`View ${author}'s personal profile`}
                  onClick={() => {
                    if (ownerId) handlePersonalStatusPage(String(ownerId));
                  }}
                >
                  {authorInitials || <UserRound size={18} aria-hidden="true" />}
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
                  <span
                    className="post-subsCnt"
                    aria-label={`${post.subscribersCount} subscribes`}
                  >
                    {post.subscribersCount} Subscribers
                  </span>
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
                {ownerId !== loginUser?.id && (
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
                    <span>
                      {post.isSubscribed ? "Subscribed" : "Subscribe"}
                    </span>
                  </button>
                )}
              </div>
              {actionErrors[post._id] && (
                <p role="alert">{actionErrors[post._id]}</p>
              )}
            </article>
          );
        })}
    </>
  );
};

export default SocialPostFrame;
