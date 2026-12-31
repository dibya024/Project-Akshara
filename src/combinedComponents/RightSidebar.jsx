import { useState, useRef, useEffect } from "react";
import {
  MessageCircle,
  UserRound,
  ChevronRight,
  ChevronLeft,
} from "lucide-react";

import RecentChats from "../components/RecentChats";

import "../CSS/commonCSS/rightSidebar.css";

const RightSidebar = ({
  loginUser,
  detailedChat,
  setDetailedChat,
  mediaMode,
  setMediaMode,
  isLoggedin,
  unreadCounts,
}) => {
  const [isOpen, setIsOpen] = useState(true);
  const [width, setWidth] = useState(350);
  const isResizing = useRef(false);
  const sidebarRef = useRef(null);

  const handlePointerDown = (event) => {
    event.preventDefault();
    isResizing.current = true;
  };

  const resizeBy = (amount) => {
    setWidth((currentWidth) =>
      Math.min(450, Math.max(200, currentWidth + amount)),
    );
  };

  const renderToggle = () => (
    <button
      className="right-sidebar-toggle"
      type="button"
      onClick={() => setIsOpen((open) => !open)}
      aria-expanded={isOpen}
      aria-label={isOpen ? "Hide right sidebar" : "Show right sidebar"}
    >
      {isOpen ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
    </button>
  );

  const renderBrand = () => (
    <div className="right-sidebar-brand">
      <span className="right-sidebar-brand-mark" aria-hidden="true">
        <MessageCircle size={19} strokeWidth={2} />
      </span>
      <div className="right-sidebar-brand-copy">
        <h1>Vartaa</h1>
        <span>MESSAGES &amp; PEOPLE</span>
      </div>
      {renderToggle()}
    </div>
  );

  useEffect(() => {
    const handlePointerMove = (event) => {
      if (!isResizing.current) return;

      const sidebarRight =
        sidebarRef.current?.getBoundingClientRect().right ?? window.innerWidth;
      setWidth(Math.min(450, Math.max(200, sidebarRight - event.clientX)));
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

  return (
    <aside
      ref={sidebarRef}
      style={{ width: isOpen ? `${width}px` : `45px` }}
      className={`right-bar-heading${isOpen ? "" : " is-collapsed"}`}
      aria-label="Right sidebar"
    >
      {!isOpen && renderToggle()}

      {isOpen &&
        (!isLoggedin ? (
          <>
            {renderBrand()}
            <div className="right-sidebar-login-prompt">
              <span className="right-sidebar-login-icon" aria-hidden="true">
                <UserRound size={21} />
              </span>
              <strong>Sign in to continue</strong>
              <p>Log in to see your conversations and connect with people.</p>
            </div>
          </>
        ) : (
          <>
            {renderBrand()}

            <div className="right-sidebar-content">
              <RecentChats
                loginUser={loginUser}
                detailedChat={detailedChat}
                setDetailedChat={setDetailedChat}
                mediaMode={mediaMode}
                setMediaMode={setMediaMode}
                unreadCounts={unreadCounts}
              />
            </div>

            <div
              className="right-sidebar-resize-handle"
              onPointerDown={handlePointerDown}
              onKeyDown={(event) => {
                if (event.key === "ArrowLeft") resizeBy(10);
                if (event.key === "ArrowRight") resizeBy(-10);
              }}
              role="separator"
              aria-label="Resize right sidebar"
              aria-orientation="vertical"
              aria-valuemin={200}
              aria-valuemax={450}
              aria-valuenow={width}
              tabIndex={0}
            />
          </>
        ))}
    </aside>
  );
};

export default RightSidebar;
