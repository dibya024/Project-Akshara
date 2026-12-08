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
  const navigate = useNavigate();

  const changeMediaModeToPrivate = () => {
    if (!mediaMode) {
      setMediaMode(true);
    }
  };

  const handlePostOwnerPage = () => {
    navigate("/social/post-owner/akshar-community");
  };

  const handleProfessionalStatusPage = () => {
    navigate("/social/owner-professional-page/akshar-community");
  };

  const handlePersonalStatusPage = () => {
    navigate("/social/owner-personal-page/akshar-community");
  };

  return (
    <div className="social-home-page">
      <div className="home-social-contents">
        <div className="each-content">
          <div className="post-owner">
            <button
              className="professional-status cursor-pointer transition-transform-duration-900 ease-in-out hover:scale-101"
              onClick={handleProfessionalStatusPage}
              aria-hidden="true"
            >
              P
            </button>
            <button
              className="post-author-details"
              onClick={handlePostOwnerPage}
            >
              <span className="post-author-name">Akshara Community</span>
            </button>
            <button
              className="profile-image"
              aria-hidden="true"
              onClick={handlePersonalStatusPage}
            >
              A
            </button>
          </div>

          <div className="post-content-area">
            <p>
              <p>Namaskar!</p>
              Hii Dibya, Akshara welcomes you. Explore the features here, share
              your experience and feedback here.
            </p>
          </div>
          <span className="post-timestamp">2 hours ago</span>

          <div className="post-actions" aria-label="Post actions">
            <button className="post-action post-action-like" type="button">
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
        </div>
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
