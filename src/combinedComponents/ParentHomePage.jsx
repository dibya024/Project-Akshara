import React from "react";

import PrivateHomePage from "../components/PrivateHomePage";
import SocialHomePage from "../socialComponents/SocialHomePage";

const ParentHomePage = ({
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
  onLogout,
  loginUser,
  authError,
}) => {
  return (
    <>
      {mediaMode ? (
        <>
          <PrivateHomePage
            currentUser={currentUser}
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
            loginUser={loginUser}
            authError={authError}
          />
        </>
      ) : (
        <>
          <SocialHomePage
            currentUser={currentUser}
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
          />
        </>
      )}
    </>
  );
};

export default ParentHomePage;
