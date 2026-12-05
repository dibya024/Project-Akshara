import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

import ParentHomePage from "./combinedComponents/ParentHomePage";
import { fetchCurrentUser, logOutAccount } from "./api/auth";

import "./App.css";

function App() {
  const [detailedChat, setDetailedChat] = useState(null);
  const [leftBarItems, setLeftBarItems] = useState(null);
  const [myProfile, setMyProfile] = useState(false);
  const [mediaMode, setMediaMode] = useState(true); //private == true
  const [authUser, setAuthUser] = useState(null);

  const navigate = useNavigate();
  const hasCheckedReload = useRef(false);

  const isLoggedin = Boolean(authUser);
  // const isLoggedin = false;

  useEffect(() => {
    if (hasCheckedReload.current) return;
    hasCheckedReload.current = true;

    const navigation = performance.getEntriesByType("navigation")[0];

    if (navigation?.type === "reload" && window.location.pathname !== "/") {
      navigate("/", { replace: true });
    }
  }, [navigate]);

  const currentUser =
    new URLSearchParams(window.location.search).get("user") === "Pradeep"
      ? "Pradeep"
      : "Dibya";
  // const currentUser = "Pradeep";


  /*Restore the login using cookies*/
  const [isAuthLoading, setIsAuthLoading] = useState(true);
  const [authError, setAuthError] = useState("");

  useEffect(() => {
    let active = true;

    fetchCurrentUser()
      .then((user) => {
        if (active) setAuthUser(user);
      })
      .catch((error) => {
        if (!active) return;
        console.error("Failed to restore login credentials : ", error.message);
        setAuthError(
          "Unable to verify your saved login, Check backend and retry!",
        );
      })
      .finally(() => {
        if (active) setIsAuthLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const handleLogin = (user) => {
    setAuthUser(user);
    setAuthError("");
  };

  if (isAuthLoading) {
    return <p role="status">Checking your session...</p>;
  }

  const handleLogout = async () => {
    setAuthError("");

    try {
      await logOutAccount();
      setAuthUser(null);
      setMyProfile(false);
      setDetailedChat(null);
      setLeftBarItems(null);
      navigate("/");
    } catch (error) {
      setAuthError(
        error instanceof Error
          ? error.message
          : "Unable to logout. Try again after some time.",
      );
    }
  };

  return (
    <>
      {authError && <p role="alert">{authError}</p>}

      <ParentHomePage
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
        onLogin={handleLogin}
        onLogout={handleLogout}
        loginUser= {authUser}
      />
    </>
  );
}

export default App;
