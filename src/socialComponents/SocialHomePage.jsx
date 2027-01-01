import React, { useState, useEffect } from "react";
import { useLocation, useNavigate, useMatch } from "react-router-dom";

import { fetchSocialPosts } from "../api/SocialPosts";

import SidebarLeft from "../combinedComponents/SidebarLeft";
import RightSidebar from "../combinedComponents/RightSidebar";
import SocialProfilePage from "./SocialProfilePage";
import MediaAndFiles from "../combinedComponents/MediaAndFiles";
import SettingsPage from "../combinedComponents/Settings";
import HomeSocial from "./HomeSocial";
import PostOwnerPage from "./PostOwnerPage";
import OwnerProfessionPage from "./OwnerProfessionPage";
import OwnerPersonalPage from "./OwnerPersonalPage";
import ManageYourPosts from "./ManageYourPosts";
import ManageYourAccount from "./ManageYourAccount";
import AksharaControls from "./AksharaControls";

import "../CSS/commonCSS/homePage.css";

const socialPaths = {
  Home: "/",
  "Media & Files": "/social/media-and-files",
  Settings: "/social/settings",
  "Manage Your Posts": "/manage-your-posts",
  "Manage Your Account": "/manage-your-social-account",
  "Akshara Controls": "/akshara-app-controls",
};

const SocialHomePage = ({
  detailedChat,
  setDetailedChat,
  myProfile,
  setMyProfile,
  leftBarItems,
  setLeftBarItems,
  mediaMode,
  setMediaMode,
  isLoggedin,
  onLogin,
  loginUser,
  setShowLogoutPage,
}) => {
  const [myPosts, setMyPosts] = useState([]);
  const [isPublishing, setIsPublishing] = useState(false);
  const [publishError, setPublishError] = useState("");
  const [postMessage, setPostMessage] = useState("");
  const [activePostTab, setActivePostTab] = useState("posts");
  const [error, setError] = useState("");
  const [isLoadingPosts, setIsLoadingPosts] = useState(true);

  useEffect(() => {
    let active = true;

    setError("");
    setIsLoadingPosts(true);

    if (!loginUser?.id) {
      setMyPosts([]);
      setIsLoadingPosts(false);
      return () => {
        active = false;
      };
    }

    fetchSocialPosts()
      .then((loadedPosts) => {
        if (!active) return;

        setMyPosts(
          loadedPosts.filter(
            (post) =>
              String(post.postOwnerId?._id ?? post.postOwnerId) ===
              String(loginUser.id),
          ),
        );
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
  const { pathname } = useLocation();
  const personalProfileMatch = useMatch("/social/owner-personal-page/:userId");
  const professionalProfileMatch = useMatch(
    "/social/owner-professional-page/:userId",
  );
  const postOwnerMatch = useMatch("/social/post-owner-page/:userId");

  const handlMyProfileChange = (isOpen) => {
    setMyProfile(isOpen);
    if (isOpen) {
      setDetailedChat(null);
      navigate("/mySocialProfile");
    }
    setLeftBarItems(null);
  };

  const handleDetailedChatChange = (chat) => {
    navigate("/");
    setDetailedChat(chat);
    if (chat) setMyProfile(false);
    setLeftBarItems(null);
  };

  const handleLeftBarItems = (page) => {
    navigate(socialPaths[page] ?? "/");
    setLeftBarItems(page);
    setDetailedChat(null);
    setMyProfile(false);
  };

  let mainContent;

  if (personalProfileMatch) {
    mainContent = (
      <OwnerPersonalPage
        userId={personalProfileMatch.params.userId}
        loginUser={loginUser}
      />
    );
  } else if (professionalProfileMatch) {
    mainContent = (
      <OwnerProfessionPage
        userId={professionalProfileMatch.params.userId}
        loginUser={loginUser}
      />
    );
  } else if (postOwnerMatch) {
    mainContent = (
      <PostOwnerPage
        userId={postOwnerMatch.params.userId}
        loginUser={loginUser}
      />
    );
  } else {
    switch (pathname) {
      case "/mySocialProfile":
        mainContent = (
          <SocialProfilePage
            loginUser={loginUser}
            setLeftBarItems={setLeftBarItems}
          />
        );
        break;

      case socialPaths["Media & Files"]:
        mainContent = <MediaAndFiles />;
        break;

      case socialPaths["Manage Your Posts"]:
        mainContent = (
          <ManageYourPosts
            loginUser={loginUser}
            myPosts={myPosts}
            postMessage={postMessage}
            setPostMessage={setPostMessage}
            publishError={publishError}
            setPublishError={setPublishError}
            isPublishing={isPublishing}
            setIsPublishing={setIsPublishing}
            activePostTab={activePostTab}
            setActivePostTab={setActivePostTab}
            error={error}
            isLoadingPosts={isLoadingPosts}
          />
        );
        break;

      case socialPaths["Manage Your Account"]:
        mainContent = <ManageYourAccount loginUser={loginUser} />;
        break;

      case socialPaths["Akshara Controls"]:
        mainContent = <AksharaControls />;
        break;
      case socialPaths.Settings:
        mainContent = <SettingsPage />;
        break;

      default:
        mainContent = (
          <HomeSocial
            loginUser={loginUser}
            mediaMode={mediaMode}
            setMediaMode={setMediaMode}
            isLoggedin={isLoggedin}
            setShowLogoutPage={setShowLogoutPage}
          />
        );
    }
  }

  return (
    <div className="flex h-screen overflow-hidden bg-black text-white justify-between">
      <SidebarLeft
        loginUser={loginUser}
        myProfile={myProfile}
        leftBarItems={leftBarItems}
        setLeftBarItems={handleLeftBarItems}
        setMyProfile={handlMyProfileChange}
        mediaMode={mediaMode}
        setMediaMode={setMediaMode}
        setDetailedChat={setDetailedChat}
        isLoggedin={isLoggedin}
        onLogin={onLogin}
        setShowLogoutPage={setShowLogoutPage}
      />
      <main className="flex-1 min-w-0 p-8 overflow-y-auto hide-scrollbar">
        {mainContent}
      </main>
      {isLoggedin && (
        <RightSidebar
          loginUser={loginUser}
          detailedChat={detailedChat}
          setDetailedChat={handleDetailedChatChange}
          mediaMode={mediaMode}
          setMediaMode={setMediaMode}
          isLoggedin={isLoggedin}
        />
      )}
    </div>
  );
};

export default SocialHomePage;
