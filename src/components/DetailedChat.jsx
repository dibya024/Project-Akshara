import { useState, useRef, useEffect } from "react";

import {
  UserRound,
  Send,
  Paperclip,
  EllipsisVertical,
  CheckSquare,
  Pencil,
  Trash2,
} from "lucide-react";

import { getConversationId, readChatCache } from "../utils/chatCache";

import { fetchContactPresence } from "../api/contacts";
import ContactProfile from "./ContactProfile";
import DetailedChatSubSection from "./DetailedChatSubSection";
import DetailedContactProfile from "./DetailedContactProfile";

import "../CSS/privateCSS/detailedChat.css";

function formatLastSeen(date) {
  const today = new Date();
  const yesterday = new Date(today);
  yesterday.setDate(today.getDate() - 1);

  const time = date.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
  if (date.toDateString() === today.toDateString()) {
    return `lastseen at today ${time}`;
  }
  if (date.toDateString() === today.toDateString()) {
    return `lastseen at yesterday ${time}`;
  }

  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const year = date.getFullYear();

  return `lastseen at ${day}-${month}-${year}`;
}

const DetailedChat = ({
  currentUserId,
  contactId,
  contactName,
  contactEmail,
}) => {
  const conversationId = getConversationId(currentUserId, contactId);
  const initialMessages = readChatCache(currentUserId)[conversationId] ?? [];

  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState(initialMessages);
  const chatContentRef = useRef(null);

  const [status, setStatus] = useState("Connecting...");
  const [contactPresence, setContactPresence] = useState(null);
  const [error, setError] = useState("");

  const [profileInfo, setProfileInfo] = useState(null);
  const [isChatMenuOpen, setIsChatMenuOpen] = useState(false);

  const [isSelectedMode, setIsSelectedMode] = useState(false);
  const [selectedMsgIds, setSelectedMsgIds] = useState(() => new Set());

  const [expandContact, setExpandContact] = useState(null);

  const socketRef = useRef(null);
  const chatOptionsRef = useRef(null);
  const chatOptionsButtonRef = useRef(null);

  useEffect(() => {
    if (!isChatMenuOpen) return;

    const handleOutsidePointer = (event) => {
      if (!chatOptionsRef.current?.contains(event.target)) {
        setIsChatMenuOpen(false);
      }
    };

    const handleMenuKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsChatMenuOpen(false);
        chatOptionsButtonRef.current?.focus();
        return;
      }

      const menuItems =
        chatOptionsRef.current?.querySelectorAll('[role="menuitem"]');
      if (!menuItems?.length) return;

      const currentIndex = Array.from(menuItems).indexOf(
        document.activeElement,
      );
      let nextIndex;

      if (event.key === "ArrowDown") {
        nextIndex =
          currentIndex < 0 ? 0 : (currentIndex + 1) % menuItems.length;
      } else if (event.key === "ArrowUp") {
        nextIndex =
          currentIndex < 0
            ? menuItems.length - 1
            : (currentIndex - 1 + menuItems.length) % menuItems.length;
      } else if (event.key === "Home") {
        nextIndex = 0;
      } else if (event.key === "End") {
        nextIndex = menuItems.length - 1;
      } else {
        return;
      }

      event.preventDefault();
      menuItems[nextIndex].focus();
    };

    document.addEventListener("pointerdown", handleOutsidePointer);
    document.addEventListener("keydown", handleMenuKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handleOutsidePointer);
      document.removeEventListener("keydown", handleMenuKeyDown);
    };
  }, [isChatMenuOpen]);

  useEffect(() => {
    const chatContent = chatContentRef.current;
    if (chatContent) chatContent.scrollTop = chatContent.scrollHeight;
  }, [messages]);

  useEffect(() => {
    if (!contactId) return;

    let cancelled = false;
    let requestInProgress = false;

    setContactPresence(null);

    const loadPresence = async () => {
      if (requestInProgress) return;
      requestInProgress = true;

      try {
        const presence = await fetchContactPresence(contactId);
        if (!cancelled) setContactPresence(presence);
      } catch (error) {
        if (!cancelled) {
          setError(
            error instanceof Error
              ? error.message
              : "Unable to load lastseen update!",
          );
        }
      } finally {
        requestInProgress = false;
      }
    };

    loadPresence();
    const intervalId = window.setInterval(loadPresence, 10_000);

    return () => {
      cancelled = true;
      window.clearInterval(intervalId);
    };
  }, [contactId]);

  const handleSubmit = (event) => {
    event.preventDefault();
    const text = message.trim();
    if (!text) return;

    if (!socketRef.current?.connected) {
      setError("Couldnot connect to chat server.");
      return;
    }

    setError("");
    socketRef.current.emit("sendMessage", { text });
    setMessage("");
  };

  const handleAvatarInfo = (name) => {
    setProfileInfo(name);
  };

  const handleToggleSelectionMode = () => {
    setSelectedMsgIds(new Set());
    setIsSelectedMode((current) => !current);
    setIsChatMenuOpen(false);
  };

  const handleMoreSettings = () => {
    setIsChatMenuOpen((isOpen) => !isOpen);
  };

  const handleProfileImage = () => {};

  const lastSeenDate = contactPresence?.lastSeenAt
    ? new Date(contactPresence.lastSeenAt)
    : null;

  const presenceText = !contactPresence
    ? status === "Connected"
      ? "Checking status..."
      : status
    : contactPresence.isOnline
      ? "Online"
      : lastSeenDate && !Number.isNaN(lastSeenDate.getTime())
        ? formatLastSeen(lastSeenDate)
        : "Last seen unavailable";

  return (
    <section className="detailed-main" aria-label="Chat conversation">
      <header className="detailed-chat-header">
        <div className="chat-options-wrap" ref={chatOptionsRef}>
          <button
            ref={chatOptionsButtonRef}
            className="more-settings"
            type="button"
            aria-label="More chat options"
            aria-haspopup="menu"
            aria-expanded={isChatMenuOpen}
            aria-controls="chat-options-menu"
            onClick={handleMoreSettings}
          >
            <EllipsisVertical size={20} />
          </button>
          {isChatMenuOpen && (
            <div
              className="chat-options-menu"
              id="chat-options-menu"
              role="menu"
              aria-label="Chat options"
            >
              <button
                className="chat-options-menu-item"
                type="button"
                role="menuitem"
                onClick={handleToggleSelectionMode}
              >
                <CheckSquare size={17} aria-hidden="true" />
                <span>{isSelectedMode ? "UnSelect" : "Select"}</span>
              </button>
              <button
                className="chat-options-menu-item"
                type="button"
                role="menuitem"
                onClick={() => setIsChatMenuOpen(false)}
              >
                <Pencil size={17} aria-hidden="true" />
                <span>Edit</span>
              </button>
              <button
                className="chat-options-menu-item is-destructive"
                type="button"
                role="menuitem"
                onClick={() => setIsChatMenuOpen(false)}
              >
                <Trash2 size={17} aria-hidden="true" />
                <span>Delete</span>
              </button>
            </div>
          )}
        </div>
        <div className="detailed-chat-contact-copy">
          <button
            className="chatName"
            type="button"
            onClick={() => handleAvatarInfo(contactName)}
          >
            {contactName}
          </button>
          <span
            className={`detailed-chat-status${contactPresence?.isOnline ? " is-connected" : ""}`}
            role="status"
          >
            <span className="detailed-chat-status-text">{presenceText}</span>
          </span>
        </div>
        <button
          className="detailed-chat-avatar hover:border-green-500"
          type="button"
          aria-label={`View ${contactName}'s profile`}
          onClick={() => handleProfileImage(contactName)}
        >
          <UserRound size={21} />
        </button>
      </header>

      <DetailedChatSubSection
        currentUserId={currentUserId}
        messages={messages}
        setMessages={setMessages}
        socketRef={socketRef}
        contactId={contactId}
        chatContentRef={chatContentRef}
        error={error}
        setError={setError}
        setStatus={setStatus}
        isSelectedMode={isSelectedMode}
        setIsSelectedMode={setIsSelectedMode}
        selectedMsgIds={selectedMsgIds}
        setSelectedMsgIds={setSelectedMsgIds}
        handleToggleSelectionMode={handleToggleSelectionMode}
      />

      <form className="chat-msg-composer" onSubmit={handleSubmit}>
        <button
          className="chat-attach-btn"
          type="button"
          aria-label="Attach a file"
        >
          <Paperclip size={18} />
        </button>
        <input
          id="chat-message"
          type="text"
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          placeholder="Enter your message"
          className="chat-msg-input"
          maxLength={1000}
        />
        <button
          className="msg-send-btn"
          type="submit"
          aria-label="Send message"
        >
          <Send size={20} />
        </button>
      </form>

      {profileInfo && (
        <ContactProfile
          currentUserId={currentUserId}
          profileInfo={profileInfo}
          setProfileInfo={setProfileInfo}
          contactId={contactId}
          contactName={contactName}
          contactEmail={contactEmail}
          onExpandContact={setExpandContact}
        />
      )}

      {expandContact && (
        <DetailedContactProfile
          contact={expandContact}
          onClose={() => setExpandContact(null)}
        />
      )}
    </section>
  );
};

export default DetailedChat;
