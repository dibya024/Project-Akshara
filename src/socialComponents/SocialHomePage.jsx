import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

import SidebarLeft from "../components/SidebarLeft";
import RightSidebar from "../components/RightSidebar";
import SocialProfilePage from "./SocialProfilePage";
import MediaAndFiles from "../components/MediaAndFiles";
import SettingsPage from "../components/Settings";
import HomeSocial from "./HomeSocial";
import PostOwnerPage from "./PostOwnerPage";
import OwnerProfessionPage from "./OwnerProfessionPage";
import OwnerPersonalPage from "./OwnerPersonalPage";

import "../CSS/homePage.css";

const socialPaths = {
  Home: "/",
  "Media & Files": "/social/media-and-files",
  Settings: "/social/settings",
};

const SocialHomePage = ({
  currentUser,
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
}) => {
  const navigate = useNavigate();
  const { pathname } = useLocation();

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

  switch (pathname) {
    case "/mySocialProfile":
      mainContent = <SocialProfilePage currentUser={currentUser} />;
      break;
    case socialPaths["Media & Files"]:
      mainContent = <MediaAndFiles />;
      break;
    case socialPaths.Settings:
      mainContent = <SettingsPage />;
      break;
    case "/social/post-owner/akshar-community":
      mainContent = <PostOwnerPage />;
      break;
    case "/social/owner-professional-page/akshar-community":
      mainContent = <OwnerProfessionPage />;
      break;
    case "/social/owner-personal-page/akshar-community":
      mainContent = <OwnerPersonalPage currentUser={currentUser} />;
      break;
    default:
      mainContent = (
        <HomeSocial mediaMode={mediaMode} setMediaMode={setMediaMode} />
      );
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
        isLoggedin={isLoggedin}
        onLogin={onLogin}
      />
      <main className="flex-1 min-w-0 p-15 overflow-y-auto hide-scrollbar">
        {mainContent}
      </main>
      <RightSidebar
        currentUser={currentUser}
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
