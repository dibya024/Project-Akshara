import React, { useState, useEffect } from "react";

import { useNavigate, useLocation } from "react-router-dom";

import SidebarLeft from "../combinedComponents/SidebarLeft";
import RightSidebar from "../combinedComponents/RightSidebar";
import DetailedChat from "./DetailedChat";
import PrivateProfilePage from "./PrivateProfilePage";
import MediaAndFiles from "../combinedComponents/MediaAndFiles";
import SettingsPage from "../combinedComponents/Settings";
import AllContacts from "./AllContacts";
import WideChatView from "./WideChatView";
import PrivateChatStatistics from "./PrivateChatStatistics";
import AppAndMe from "../combinedComponents/AppAndMe";

import { fetchUnreadCounts } from "../api/conversations";

import "../CSS/commonCSS/homePage.css";

const privatePaths = {
  Home: "/",
  "App N Me": "/private/app-and-me",
  "All Contacts": "/private/all-contacts",
  "Chats Statistics": "/private/chats-statistics",
  "Media & Files": "/private/media-and-files",
  Settings: "/private/settings",
};

const PrivateHomePage = ({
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
  onLogout,
  onDeleteAccount,
  loginUser,
  sessionSeconds,
  showSessionPopup,
  onToggleSessionPopup,
  authError,
  setShowLogoutPage,
}) => {
  const [unreadCounts, setUnreadCounts] = useState({});
  const [error, setError] = useState("");

  const navigate = useNavigate();
  const { pathname } = useLocation();

  const handlMyProfileChange = (isOpen) => {
    setMyProfile(isOpen);
    if (isOpen) {
      setDetailedChat(null);
      navigate("/myPrivateProfile");
    }
    setLeftBarItems(null);
  };

  const handleDetailedChatChange = (chat) => {
    setDetailedChat(chat);
    if (chat) setMyProfile(false);
    setLeftBarItems(null);
  };

  const handleLeftBarItems = (page) => {
    navigate(privatePaths[page] ?? "/");
    setLeftBarItems(page);
    setDetailedChat(null);
    setMyProfile(false);
  };

  useEffect(() => {
    let active = true;
    let reqInProgress = false;

    const loadUnreadCounts = async () => {
      if (reqInProgress) return;
      reqInProgress = true;

      try {
        const rows = await fetchUnreadCounts();
        if (!active) return;

        const counts = {};
        for (const row of rows) {
          counts[row.contactId] = row.unreadCount;
        }
        setUnreadCounts(counts);
      } catch (error) {
        if (active) {
          setError(
            error instanceof Error
              ? error.message
              : "Unable to load unread message counts.",
          );
        }
      } finally {
        reqInProgress = false;
      }
    };
    loadUnreadCounts();
    const intervalId = window.setInterval(loadUnreadCounts, 2_000);

    return () => {
      active = false;
      window.clearInterval(intervalId);
    };
  }, []);

  let mainContent;

  switch (pathname) {
    case "/myPrivateProfile":
      mainContent = (
        <PrivateProfilePage
          onDeleteAccount={onDeleteAccount}
          onLogout={onLogout}
          loginUser={loginUser}
        />
      );
      break;

    case privatePaths["Media & Files"]:
      mainContent = <MediaAndFiles />;
      break;

    case privatePaths["All Contacts"]:
      mainContent = (
        <AllContacts
          currentUserId={loginUser?.id}
          onOpenChat={handleDetailedChatChange}
        />
      );
      break;

    case privatePaths.Settings:
      mainContent = <SettingsPage />;
      break;

    case privatePaths["Chats Statistics"]:
      mainContent = <PrivateChatStatistics />;
      break;

    case privatePaths["App N Me"]:
      mainContent = (
        <AppAndMe
          loginUser={loginUser}
          sessionSeconds={sessionSeconds}
          showSessionPopup={showSessionPopup}
          onToggleSessionPopup={onToggleSessionPopup}
        />
      );
      break;

    default:
      mainContent = (
        <WideChatView
          isLoggedin={isLoggedin}
          loginUser={loginUser}
          currentUserId={loginUser?.id}
          onSelectChat={handleDetailedChatChange}
          unreadCounts={unreadCounts}
        />
      );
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
        isLoggedin={isLoggedin}
        setDetailedChat={setDetailedChat}
        onLogin={onLogin}
        setShowLogoutPage={setShowLogoutPage}
      />
      <main className="flex-1 min-w-0 p-15 overflow-y-auto hide-scrollbar">
        {error && <p role="alert">{error}</p>}
        {!detailedChat && myProfile && pathname === "/myPrivateProfile" && (
          <PrivateProfilePage
            onDeleteAccount={onDeleteAccount}
            onLogout={onLogout}
            loginUser={loginUser}
          />
        )}
        {!myProfile && detailedChat && (
          <DetailedChat
            key={`${loginUser?.id}:${detailedChat?.id ?? detailedChat}`}
            currentUserId={loginUser?.id}
            contactId={detailedChat?.id}
            contactName={detailedChat?.name ?? detailedChat}
            contactEmail={detailedChat?.email ?? detailedChat}
          />
        )}

        {!detailedChat && !myProfile && isLoggedin && mainContent}
      </main>
      {isLoggedin && (
        <RightSidebar
          loginUser={loginUser}
          detailedChat={detailedChat}
          setDetailedChat={handleDetailedChatChange}
          mediaMode={mediaMode}
          setMediaMode={setMediaMode}
          isLoggedin={isLoggedin}
          unreadCounts={unreadCounts}
        />
      )}
    </div>
  );
};

export default PrivateHomePage;
