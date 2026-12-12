import React from "react";
import { useLocation, useNavigate, useMatch } from "react-router-dom";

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

import "../CSS/commonCSS/homePage.css";

const socialPaths = {
  Home: "/",
  "Media & Files": "/social/media-and-files",
  Settings: "/social/settings",
  "Manage Your Posts": "/social/post-management"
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
}) => {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const personalProfileMatch = useMatch("/social/owner-personal-page/:userId");
  const professionalProfileMatch = useMatch(
    "/social/owner-professional-page/:userId",
  );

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
  } else {
    switch (pathname) {
      case "/mySocialProfile":
        mainContent = <SocialProfilePage loginUser={loginUser} />;
        break;
      case socialPaths["Media & Files"]:
        mainContent = <MediaAndFiles />;
        break;
      case socialPaths["Manage Your Posts"]:
        mainContent = <ManageYourPosts />;
        break;
      case socialPaths.Settings:
        mainContent = <SettingsPage />;
        break;
      case "/social/post-owner/akshar-community":
        mainContent = <PostOwnerPage />;
        break;

      default:
        mainContent = (
          <HomeSocial mediaMode={mediaMode} setMediaMode={setMediaMode} />
        );
    }
  }

  return (
    <div className="flex h-screen overflow-hidden bg-black text-white justify-between">
      <SidebarLeft
        myProfile={myProfile}
        leftBarItems={leftBarItems}
        setLeftBarItems={handleLeftBarItems}
        setMyProfile={handlMyProfileChange}
        mediaMode={mediaMode}
        setMediaMode={setMediaMode}
        setDetailedChat={setDetailedChat}
        isLoggedin={isLoggedin}
        onLogin={onLogin}
      />
      <main className="flex-1 min-w-0 p-8 overflow-y-auto hide-scrollbar">
        {mainContent}
      </main>
      <RightSidebar
        loginUser={loginUser}
        detailedChat={detailedChat}
        setDetailedChat={handleDetailedChatChange}
        mediaMode={mediaMode}
        setMediaMode={setMediaMode}
        isLoggedin={isLoggedin}
      />
    </div>
  );
};

export default SocialHomePage;
