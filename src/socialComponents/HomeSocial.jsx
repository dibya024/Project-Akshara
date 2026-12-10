import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import { fetchSocialPosts, createSocialPosts } from "../api/SocialPosts";
import "../socialCSS/homeSocial.css";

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
  const [message, setMessage] = useState("");
  const [isComposerOen, setIsComposerOen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const changeMediaModeToPrivate = () => {
    if (!mediaMode) {
      setMediaMode(true);
    }
  };

  useEffect(() => {
    let active = true;

    fetchSocialPosts()
      .then((loadedPosts) => {
        if (active) setPosts(loadedPosts);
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
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const handlePostOwnerPage = () => {
    navigate("/social/post-owner/akshar-community");
  };

  const handleProfessionalStatusPage = (userId) => {
    navigate(`/social/owner-professional-page/${userId}`);
  };

  const handlePersonalStatusPage = (userId) => {
    navigate(`/social/owner-personal-page/${userId}`);
  };

  return (
    <div className="social-home-page">
      <div className="home-social-contents">
        {loading && <p role="status">Loading posts...</p>}
        {!loading && error && <p role="alert">{error}</p>}
        {!loading && !error && posts.length === 0 && <p>No posts yet.</p>}

        {!loading &&
          !error &&
          posts.map((post) => {
            const author = post.postOwnerId?.name || "Community member";

            return (
              <article className="each-content" key={post._id}>
                <div className="post-owner">
                  <button
                    className="professional-status cursor-pointer transition-transform-duration-900 ease-in-out hover:scale-101"
                    onClick={() =>
                      handleProfessionalStatusPage(post.postOwnerId?._id)
                    }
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
                    onClick={() =>
                      handlePersonalStatusPage(post.postOwnerId?._id)
                    }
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
      </div>

      <footer className="home-social-footer">
        <button
          className="social-footer-button social-footer-button--active"
          type="button"
          aria-label="Social home"
        >
          <Home size={21} />
          <span>Home</span>
        </button>

        <button
          className="social-footer-create"
          type="button"
          aria-label="Create a post"
        >
          <Plus size={24} />
        </button>

        <button
          className="social-footer-button"
          type="button"
          onClick={changeMediaModeToPrivate}
        >
          <span>Private</span>
        </button>
      </footer>
    </div>
  );
};

export default HomeSocial;
