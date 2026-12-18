import { useState, useRef, useEffect } from "react";
import { io } from "socket.io-client";

import {
  MessageCircle,
  UserRound,
  Send,
  Paperclip,
  EllipsisVertical,
  ChevronDown,
  CheckSquare,
  Pencil,
  Trash2,
} from "lucide-react";

import {
  getConversationId,
  readChatCache,
  writeChatCache,
} from "../utils/chatCache";

import { fetchContactPresence } from "../api/contacts";
import ContactProfile from "./ContactProfile";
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
  const messageRef = useRef(initialMessages);
  const chatContentRef = useRef(null);

  const [status, setStatus] = useState("Connecting...");
  const [contactPresence, setContactPresence] = useState(null);
  const [error, setError] = useState("");

  const [profileInfo, setProfileInfo] = useState(null);
  const [openMessageMenu, setopenMessageMenuId] = useState(null);
  const [isChatMenuOpen, setIsChatMenuOpen] = useState(false);

  const [isSelectedMode, setIsSelectedMode] = useState(false);
  const [selectedMsgIds, setSelectedMsgIds] = useState(() => new Set());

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

  const saveCachedMessages = (updatedMessages) => {
    const cache = readChatCache(currentUserId);
    writeChatCache(currentUserId, {
      ...cache,
      [conversationId]: updatedMessages,
    });
  };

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

  useEffect(() => {
    const socket = io("http://localhost:5000", { withCredentials: true });

    socketRef.current = socket;

    socket.on("connect", () => {
      setStatus("Connected");
      setError("");
      socket.emit("joinChat", { contactId });
    });

    socket.on("chatHistory", (history) => {
      messageRef.current = history;
      setMessages(history);
      saveCachedMessages(history);
    });

    socket.on("newMessage", (newMessage) => {
      const updatedMessages = [...messageRef.current, newMessage];
      messageRef.current = updatedMessages;
      setMessages(updatedMessages);
      saveCachedMessages(updatedMessages);
    });

    socket.on("messageDeleted", ({ messageId }) => {
      const updatedMessages = messageRef.current.filter(
        (item) => item._id !== messageId,
      );
      messageRef.current = updatedMessages;
      setMessages(updatedMessages);
      saveCachedMessages(updatedMessages);
      setopenMessageMenuId((openId) => (openId === messageId ? null : openId));
    });

    socket.on("chatError", (message) => {
      setError(message);
    });

    socket.on("disconnect", () => {
      setStatus("Disconnected");
    });

    socket.on("connect_error", () => {
      setStatus("Connection failed!");
    });

    return () => {
      socket.disconnect();
      socketRef.current = null;
    };
  }, [contactId, currentUserId]);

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

  const toggleMsgSelection = (messageId) => {
    setSelectedMsgIds((current) => {
      const next = new Set(current);

      if (next.has(messageId)) next.delete(messageId);
      else next.add(messageId);

      return next;
    });
  };

  const handleToggleSelectionMode = () => {
    setSelectedMsgIds(new Set());
    setIsSelectedMode((current) => !current);
    setIsChatMenuOpen(false);
  };

  const handleMoreSettings = () => {
    setIsChatMenuOpen((isOpen) => !isOpen);
  };

  const handleEditChatMessage = () => {};

  const handleDeleteChatMessage = (item) => {
    setopenMessageMenuId(null);

    if (item.senderId !== currentUserId) {
      setError("You can only delete your own messages");
      return;
    }
    if (!socketRef.current?.connected) {
      setError("Connection failed!");
      return;
    }
    if (
      !window.confirm(
        "Delete this message for everyone ? This can't be undone.",
      )
    ) {
      return;
    }
    setError("");
    socketRef.current.emit("deleteMessage", { messageId: item._id });
  };

  const handleSelectChatMessage = () => {};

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
            {presenceText}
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

      <div
        ref={chatContentRef}
        className={`detailed-chat-content${messages.length === 0 ? " detailed-chat-content--empty" : ""}`}
      >
        {messages.length === 0 ? (
          <div className="detailed-chat-empty">
            <span className="detailed-chat-empty-icon" aria-hidden="true">
              <MessageCircle size={24} />
            </span>
            <p>Start a conversation</p>
            <span>Send a message to get things going.</span>
          </div>
        ) : (
          messages.map((item) => (
            <div
              className={`chat-msg-row ${item.senderId === currentUserId ? "chat-msg-row--sent" : "chat-msg-row--received"}${isSelectedMode ? " chat-msg-row--selecting" : ""}`}
              key={item._id}
            >
              {isSelectedMode && item.senderId !== currentUserId && (
                <input
                  type="checkbox"
                  className="chat-msg-select-checkbox"
                  aria-label="Select Message"
                  checked={selectedMsgIds.has(item._id)}
                  onChange={() => toggleMsgSelection(item._id)}
                />
              )}

              <p
                className={`chat-msg ${item.senderId === currentUserId ? "chat-msg--sent" : "chat-msg--received"}`}
              >
                {item.text}
              </p>

              {isSelectedMode && item.senderId === currentUserId && (
                <input
                  type="checkbox"
                  className="chat-msg-select-checkbox"
                  aria-label="Select Message"
                  checked={selectedMsgIds.has(item._id)}
                  onChange={() => toggleMsgSelection(item._id)}
                />
              )}
              <button
                className="chat-msg-menu-trigger"
                type="button"
                aria-label="Message options"
                onClick={() =>
                  setopenMessageMenuId((openId) =>
                    openId === item._id ? null : item._id,
                  )
                }
              >
                <ChevronDown size={18} aria-hidden="true" />
              </button>
              {openMessageMenu === item._id && (
                <div className="chat-msg-menu">
                  {item.senderId === currentUserId && (
                    <button type="button" onClick={handleEditChatMessage}>
                      Edit
                    </button>
                  )}
                  <button type="button" onClick={handleSelectChatMessage}>
                    Select
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteChatMessage(item)}
                  >
                    Delete
                  </button>
                  <button
                    type="button"
                    onClick={() => setopenMessageMenuId(null)}
                  >
                    Cancel
                  </button>
                </div>
              )}
            </div>
          ))
        )}
      </div>

      {error && (
        <p className="detailed-chat-error" role="alert">
          {error}
        </p>
      )}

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
          profileInfo={profileInfo}
          setProfileInfo={setProfileInfo}
          contactName={contactName}
          contactEmail={contactEmail}
        />
      )}
    </section>
  );
};

export default DetailedChat;
