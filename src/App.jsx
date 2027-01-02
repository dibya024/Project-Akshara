import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { io } from "socket.io-client";
import { Clock } from "lucide-react";

import ParentHomePage from "./combinedComponents/ParentHomePage";
import { fetchCurrentUser, logOutAccount, deleteMyAccount } from "./api/auth";
import { sessionClock } from "./utils/sessionClock";
import { API_BASE_URL } from "./api/api_config";

import "./App.css";
import LogoutPage from "./combinedComponents/LogoutPage";

function App() {
  const [detailedChat, setDetailedChat] = useState(null);
  const [leftBarItems, setLeftBarItems] = useState("Home");
  const [myProfile, setMyProfile] = useState(false);
  const [mediaMode, setMediaMode] = useState(true); //private == true
  const [authUser, setAuthUser] = useState(null);
  const [showSessionPopup, setShowSessionPopup] = useState(true);

  const [showLogoutPage, setShowLogoutPage] = useState(true);

  const navigate = useNavigate();
  const hasCheckedReload = useRef(false);

  const isLoggedin = Boolean(authUser);

  const sessionSeconds = sessionClock(authUser?.id);

  useEffect(() => {
    if (hasCheckedReload.current) return;
    hasCheckedReload.current = true;

    const navigation = performance.getEntriesByType("navigation")[0];

    if (navigation?.type === "reload" && window.location.pathname !== "/") {
      navigate("/", { replace: true });
    }
  }, [navigate]);

  //Restore the login using cookies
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
          "Unable to verify your saved login, Check backend and try again!",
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

  useEffect(() => {
    if (!authUser?.id) return;

    const socket = io(API_BASE_URL, { withCredentials: true });
    // const socket = io("http://localhost:5000", { withCredentials: true });

    return () => {
      socket.disconnect();
    };
  }, [authUser?.id]);

  if (isAuthLoading) {
    return <p role="status">Getting things ready for you...</p>;
  }

  const handleLogout = async () => {
    const confirmed = window.confirm("Logout of this account?");
    if (!confirmed) return false;

    setAuthError("");

    try {
      await logOutAccount();
      setAuthUser(null);
      setShowSessionPopup(false);
      setMyProfile(false);
      setDetailedChat(null);
      setLeftBarItems(null);
      navigate("/");
      return true;
    } catch (error) {
      setAuthError(
        error instanceof Error
          ? error.message
          : "Unable to logout. Try again after some time.",
      );
      return false;
    }
  };

  const handleDeleteAccount = async () => {
    const confirmed = window.confirm(
      "Permanently delete your account ? All data, posts, chats, messages will be lost. This can't be undone.",
    );

    if (!confirmed) return false;

    setAuthError("");

    try {
      await deleteMyAccount();
      setAuthUser(null);
      setShowSessionPopup(false);
      setMyProfile(false);
      setDetailedChat(null);
      setLeftBarItems("Home");
      setMediaMode(false);
      navigate("/", { replace: true });
    } catch (error) {
      setAuthError(
        error instanceof Error
          ? error.message
          : "Unable to delete your account!",
      );
      return false;
    }
  };

  return (
    <>
      {isLoggedin && showSessionPopup && (
        <div className="app-session-popup" aria-label="Live session timer">
          <Clock size={18} aria-hidden="true" />
          <span>Live session</span>
          <strong>
            {sessionSeconds >= 3600
              ? `${Math.floor(sessionSeconds / 3600)}h ${Math.floor(
                  (sessionSeconds % 3600) / 60,
                )}m`
              : `${Math.floor(sessionSeconds / 60)}m ${String(
                  sessionSeconds % 60,
                ).padStart(2, "0")}s`}
          </strong>
        </div>
      )}
      {!isLoggedin && showLogoutPage && (
        <LogoutPage
          mediaMode={mediaMode}
          setMediaMode={setMediaMode}
          setShowLogoutPage={setShowLogoutPage}
          onLogin={handleLogin}
        />
      )}
      {(isLoggedin || !mediaMode) && (
        <ParentHomePage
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
          onDeleteAccount={handleDeleteAccount}
          loginUser={authUser}
          sessionSeconds={sessionSeconds}
          showSessionPopup={showSessionPopup}
          onToggleSessionPopup={() => setShowSessionPopup((shown) => !shown)}
          authError={authError}
          setShowLogoutPage={setShowLogoutPage}
        />
      )}
    </>
  );
}

export default App;
