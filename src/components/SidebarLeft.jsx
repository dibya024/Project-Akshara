import { useState, useRef, useEffect } from "react";
import {
  Home,
  Settings,
  UserRound,
  Users,
  File,
  MessageCircle,
  X,
} from "lucide-react";

import LoginPage from "../Authentication/LoginPage";
import SignUpPage from "../Authentication/SignUpPage";
import "../CSS/sidebarLeft.css";

const navItems = [
  { icon: Home, label: "Home" },
  { icon: Users, label: "All Contacts" },
  { icon: MessageCircle, label: "Chats" },
  { icon: File, label: "Media & Files" },
  { icon: Settings, label: "Settings" },
];

const socialNavItems = [
  { icon: Home, label: "Home" },
  { icon: File, label: "Media & Files" },
  { icon: Settings, label: "Settings" },
];

const SidebarLeft = ({
  myProfile,
  setMyProfile,
  leftBarItems,
  setLeftBarItems,
  mediaMode,
  setMediaMode,
  isLoggedin,
  setDetailedChat,
}) => {
  const [width, setWidth] = useState(260);
  const [openLogInPage, setOpenLogInPage] = useState(false);
  const [openSignUpPage, setOpenSignUpPage] = useState(false);
  const [loginMessage, setLoginMessage] = useState("");
  const isResizing = useRef(false);
  const sidebarRef = useRef(null);

  const handlePointerDown = (event) => {
    event.preventDefault();
    isResizing.current = true;
  };

  const handleMyProfile = () => {
    setMyProfile(true);
  };

  const handleLeftBarItemChange = (item) => {
    setLeftBarItems(item);
  };

  const resizeBy = (amount) => {
    setWidth((currentWidth) =>
      Math.min(360, Math.max(160, currentWidth + amount)),
    );
  };

  const handleLoginToAccount = () => {
    setLoginMessage("");
    setOpenSignUpPage(false);
    setMediaMode(true);
    setOpenLogInPage(true);
  };

  useEffect(() => {
    const handlePointerMove = (event) => {
      if (!isResizing.current) return;

      const sidebarLeft = sidebarRef.current?.getBoundingClientRect().left ?? 0;
      setWidth(Math.min(360, Math.max(160, event.clientX - sidebarLeft)));
    };

    const handlePointerUp = () => {
      isResizing.current = false;
    };

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", handlePointerUp);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
    };
  }, []);

   const changeMediaModeToPrivate = () => {
    if (!mediaMode) {
      setMediaMode(true);
    }
  };

  const changeMediaModeToSocial = () => {
    setDetailedChat(null);
    setMyProfile(false);
    setLeftBarItems(null);

    if (mediaMode) {
      setMediaMode(false);
    }
  };

  return (
    <aside
      ref={sidebarRef}
      style={{ width: `${width}px` }}
      className="left-bar-heading"
    >
      <div className="sidebar-brand">
        <h1>Akshara</h1>
      </div>

      <div className="flex gap-4">
        <button
          className="home-mode-button home-mode-button-private"
          onClick={changeMediaModeToPrivate}
        >
          Private
        </button>
        <button
          className="home-mode-button home-mode-button-social"
          onClick={changeMediaModeToSocial}
        >
          Social
        </button>
      </div>

      {!isLoggedin ? (
        <>
          <h1>Log in to continue</h1>
        </>
      ) : (
        <>
          <nav className="sidebar-navigation" aria-label="Main navigation">
            {mediaMode
              ? navItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      className={`nav-items ${leftBarItems === item.label ? "active" : ""}`}
                      style={{ width: `${width - 30}px` }}
                      key={item.label}
                      href={item.href}
                      onClick={() => handleLeftBarItemChange(item.label)}
                    >
                      <Icon size={24} aria-hidden="true" />
                      <span>{item.label}</span>
                    </button>
                  );
                })
              : socialNavItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      className={`nav-items ${leftBarItems === item.label ? "active" : ""}`}
                      style={{ width: `${width - 30}px` }}
                      key={item.label}
                      href={item.href}
                      onClick={() => handleLeftBarItemChange(item.label)}
                    >
                      <Icon size={24} aria-hidden="true" />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
          </nav>
        </>
      )}

      <div
        className="sidebar-resize-handle"
        onPointerDown={handlePointerDown}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") resizeBy(-10);
          if (event.key === "ArrowRight") resizeBy(10);
        }}
        role="separator"
        aria-label="Resize sidebar"
        aria-orientation="vertical"
        aria-valuemin={160}
        aria-valuemax={360}
        aria-valuenow={width}
        tabIndex={0}
      />

      {!isLoggedin ? (
        <>
          <button className="leftbar-bottom" onClick={handleLoginToAccount}>
            <UserRound size={25} aria-hidden="true" />
            <span>Login here</span>
          </button>
        </>
      ) : (
        <>
          <button className="leftbar-bottom" onClick={handleMyProfile}>
            <UserRound size={25} aria-hidden="true" />
            <span>Dibyaranjan</span>
          </button>
        </>
      )}

      {openLogInPage && (
        <LoginPage
          setOpenLogInPage={setOpenLogInPage}
          loginMessage={loginMessage}
          setLoginMessage={setLoginMessage}
          setOpenSignUpPage={setOpenSignUpPage}
        />
      )}

      {openSignUpPage && (
        <SignUpPage
          setOpenSignUpPage={setOpenSignUpPage}
          setOpenLogInPage={setOpenLogInPage}
        />
      )}
    </aside>
  );
};

export default SidebarLeft;
