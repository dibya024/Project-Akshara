import { useState, useRef, useEffect } from "react";
import {
  Home,
  Settings,
  UserRound,
  Users,
  File,
  MessageCircle,
  LockKeyhole,
  Globe2,
  Newspaper,
  ChevronLeft,
  ChevronRight,
  UserRoundCog,
  SlidersHorizontal,
} from "lucide-react";

import { useNavigate, useLocation } from "react-router-dom";

import LoginPage from "../Authentication/LoginPage";
import SignUpPage from "../Authentication/SignUpPage";
import "../CSS/commonCSS/sidebarLeft.css";

const navItems = [
  { icon: Home, label: "Home", path: "/" },
  { icon: UserRoundCog, label: "App N Me", path: "/private/app-and-me" },
  { icon: Users, label: "All Contacts", path: "/private/all-contacts" },
  { icon: Settings, label: "App Settings", path: "/private/settings" },
  { icon: File, label: "Media & Files", path: "/private/media-and-files" },
  {
    icon: MessageCircle,
    label: "Chats Statistics",
    path: "/private/chats-statistics",
  },
];

const socialNavItems = [
  { icon: Home, label: "Home", path: "/" },
  { icon: Settings, label: "Settings", path: "/social/settings" },
  { icon: File, label: "Media & Files", path: "/social/media-and-files" },
  {
    icon: SlidersHorizontal,
    label: "Akshara Controls",
    path: "/akshara-app-controls",
  },
  { icon: Newspaper, label: "Manage Your Posts", path: "/manage-your-posts" },
  {
    icon: UserRound,
    label: "Manage Your Account",
    path: "/manage-your-social-account",
  },
];

const SidebarLeft = ({
  loginUser,
  myProfile,
  setMyProfile,
  leftBarItems,
  setLeftBarItems,
  mediaMode,
  setMediaMode,
  setDetailedChat,
  isLoggedin,
  onLogin,
  setShowLogoutPage,
}) => {
  const [width, setWidth] = useState(260);
  const [openLogInPage, setOpenLogInPage] = useState(false);
  const [openSignUpPage, setOpenSignUpPage] = useState(false);
  const [loginMessage, setLoginMessage] = useState("");
  const [isOpen, setIsOpen] = useState(true);

  const isResizing = useRef(false);
  const sidebarRef = useRef(null);

  const navigate = useNavigate();
  const { pathname } = useLocation();

  const handlePointerDown = (event) => {
    event.preventDefault();
    isResizing.current = true;
  };

  const renderToggle = () => (
    <button
      className="left-sidebar-toggle"
      type="button"
      onClick={() => setIsOpen((open) => !open)}
      aria-expanded={isOpen}
      aria-label={isOpen ? "Collapse left sidebar" : "Expand left sidebar"}
      title={isOpen ? "Collapse left sidebar" : "Expand left sidebar"}
    >
      {isOpen ? (
        <ChevronLeft size={20} />
      ) : (
        <span
          className={`sidebar-brand-mark ${mediaMode ? "private" : "social"}`}
          aria-hidden="true"
        >
          A
        </span>
      )}
    </button>
  );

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
    setShowLogoutPage(true);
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
    setMediaMode(true);
    setDetailedChat(null);
    setMyProfile(false);
    setLeftBarItems("Home");
    setShowLogoutPage(true);
  };

  const changeMediaModeToSocial = () => {
    setMediaMode(false);
    setDetailedChat(null);
    setMyProfile(false);
    setLeftBarItems("Home");
    navigate("/");
  };

  const renderNavigation = (isCollapsed = false) => (
    <nav
      className={`sidebar-navigation${isCollapsed ? " sidebar-navigation--collapsed" : ""}`}
      aria-label="Main navigation"
    >
      {(mediaMode ? navItems : socialNavItems).map((item) => {
        const Icon = item.icon;
        const isActive = pathname === item.path;

        return (
          <button
            className={`nav-items ${isActive ? (mediaMode ? "active-private" : "active-social") : ""}`}
            key={item.label}
            onClick={() => handleLeftBarItemChange(item.label)}
            aria-current={isActive ? "page" : undefined}
            title={item.label}
          >
            <span className="nav-icon">
              <Icon size={20} strokeWidth={1.9} aria-hidden="true" />
            </span>
            <span className="nav-label">{item.label}</span>
          </button>
        );
      })}
    </nav>
  );

  return (
    <aside
      ref={sidebarRef}
      style={{ width: isOpen ? `${width}px` : "48px" }}
      className={`left-bar-heading${isOpen ? "" : " is-collapsed"}`}
    >
      {!isOpen && (
        <div className="sidebar-brand sidebar-brand--collapsed">
          {renderToggle()}
        </div>
      )}
      {!isOpen && isLoggedin && renderNavigation(true)}
      {isOpen && (
        <>
          <div className="sidebar-brand" aria-label="Akshara">
            <span
              className={`sidebar-brand-mark ${mediaMode ? "private" : "social"}`}
              aria-hidden="true"
            >
              A
            </span>
            <div className="sidebar-brand-copy">
              <h1>Akshara</h1>
              <span>{mediaMode ? "Private space" : "Social space"}</span>
            </div>
            {renderToggle()}
          </div>

          <div className="sidebar-mode-switch" aria-label="Choose workspace">
            <button
              className={`home-mode-button ${mediaMode ? "active" : ""}`}
              onClick={changeMediaModeToPrivate}
              aria-pressed={mediaMode}
              type="button"
              title="Private"
            >
              <LockKeyhole size={16} aria-hidden="true" />
              <span>Private</span>
            </button>
            <button
              className={`home-mode-button ${!mediaMode ? "active" : ""}`}
              onClick={changeMediaModeToSocial}
              aria-pressed={!mediaMode}
              type="button"
              title="Social"
            >
              <Globe2 size={16} aria-hidden="true" />
              <span>Social</span>
            </button>
          </div>
          {!isLoggedin ? (
            <div className="sidebar-logged-out">
              <div className="sidebar-empty-icon">
                <LockKeyhole size={22} aria-hidden="true" />
              </div>
              <strong>Welcome back</strong>
              <p>Sign in to access your conversations.</p>
            </div>
          ) : (
            <>
              <div className="sidebar-section-heading">
                <span>Workspace</span>
              </div>
              {renderNavigation()}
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
            <button className="leftbar-bottom" onClick={handleLoginToAccount}>
              <span className="profile-avatar">
                <UserRound size={19} aria-hidden="true" />
              </span>
              <span className="profile-copy">
                <strong>Log in</strong>
                <small>Continue to Akshara</small>
              </span>
            </button>
          ) : (
            <button className="leftbar-bottom" onClick={handleMyProfile}>
              <span className="profile-avatar">
                <UserRound size={19} aria-hidden="true" />
                <span className="profile-status" aria-label="Online" />
              </span>
              <span className="profile-copy">
                <strong>{loginUser?.name}</strong>
                <small className="flex flex-row gap-0.5">
                  View <p>{mediaMode ? "Private" : "Social"}</p> profile
                </small>
              </span>
            </button>
          )}
        </>
      )}

      {openLogInPage && (
        <LoginPage
          setOpenLogInPage={setOpenLogInPage}
          loginMessage={loginMessage}
          setLoginMessage={setLoginMessage}
          setOpenSignUpPage={setOpenSignUpPage}
          onLogin={onLogin}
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
