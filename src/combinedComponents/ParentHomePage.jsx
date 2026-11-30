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
          />
        </>
      )}
    </>
  );
};

export default ParentHomePage;
