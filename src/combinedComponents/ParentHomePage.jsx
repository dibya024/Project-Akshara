import React from "react";

import PrivateHomePage from "../components/PrivateHomePage";
import SocialHomePage from "../socialComponents/SocialHomePage";

const ParentHomePage = ({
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
  return (
    <>
      {mediaMode ? (
        <>
          <PrivateHomePage
            detailedChat={detailedChat}
            setDetailedChat={setDetailedChat}
            myProfile={myProfile}
            setMyProfile={setMyProfile}
            leftBarItems={leftBarItems}
            setLeftBarItems={setLeftBarItems}
            mediaMode={mediaMode}
            setMediaMode={setMediaMode}
            isLoggedin={isLoggedin}
            onLogin={onLogin}
            onLogout={onLogout}
            onDeleteAccount={onDeleteAccount}
            loginUser={loginUser}
            sessionSeconds={sessionSeconds}
            showSessionPopup={showSessionPopup}
            onToggleSessionPopup={onToggleSessionPopup}
            authError={authError}
            setShowLogoutPage={setShowLogoutPage}
          />
        </>
      ) : (
        <>
          <SocialHomePage
            detailedChat={detailedChat}
            setDetailedChat={setDetailedChat}
            myProfile={myProfile}
            setMyProfile={setMyProfile}
            leftBarItems={leftBarItems}
            setLeftBarItems={setLeftBarItems}
            mediaMode={mediaMode}
            setMediaMode={setMediaMode}
            isLoggedin={isLoggedin}
            onLogin={onLogin}
            loginUser={loginUser}
            setShowLogoutPage={setShowLogoutPage}
          />
        </>
      )}
    </>
  );
};

export default ParentHomePage;
