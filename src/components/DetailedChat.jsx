import { useState, useRef, useEffect } from "react";
import { X } from "lucide-react";
import { io } from "socket.io-client";

import {
  MessageCircle,
  UserRound,
  Send,
  Paperclip,
  EllipsisVertical,
  ChevronDown,
} from "lucide-react";

import {
  getConversationId,
  readChatCache,
  writeChatCache,
} from "../utils/chatCache";

import "../CSS/privateCSS/detailedChat.css";

const DetailedChat = ({ currentUserId, contactId, contactName }) => {
  const conversationId = getConversationId(currentUserId, contactId);
  const initialMessages = readChatCache(currentUserId)[conversationId] ?? [];

  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState(initialMessages);
  const messageRef = useRef(initialMessages);
  const chatContentRef = useRef(null);

  const [status, setStatus] = useState("Connecting...");
  const [error, setError] = useState("");

  const [profileInfo, setProfileInfo] = useState(null);
  const [openMessageMenu, setopenMessageMenuId] = useState(null);

  const socketRef = useRef(null);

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

  const handleMoreSettings = () => {};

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

  return (
    <section className="detailed-main" aria-label="Chat conversation">
      <header className="detailed-chat-header">
        <button
          className="more-settings"
          type="button"
          aria-label="More chat options"
          onClick={handleMoreSettings}
        >
          <EllipsisVertical size={20} />
        </button>
        <div className="detailed-chat-contact-copy">
          <button
            className="chatName"
            type="button"
            onClick={() => handleAvatarInfo(contactName)}
          >
            {contactName}
          </button>
          <span
            className={`detailed-chat-status${status === "Connected" ? " is-connected" : ""}`}
            role="status"
          >
            {status}
          </span>
        </div>
        <button
          className="detailed-chat-avatar"
          type="button"
          aria-label={`View ${contactName}'s profile`}
          onClick={() => handleAvatarInfo(contactName)}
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
              className={`chat-msg-row ${item.senderId === currentUserId ? "chat-msg-row--sent" : "chat-msg-row--received"}`}
              key={item._id}
            >
              <p
                className={`chat-msg ${item.senderId === currentUserId ? "chat-msg--sent" : "chat-msg--received"}`}
              >
                {item.text}
              </p>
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
        <div
          className="detailed-profile-popup-backdrop"
          onClick={() => setProfileInfo(null)}
        >
          <section
            className="detailed-profile-popup"
            role="dialog"
            aria-modal="true"
            aria-labelledby="profile-popup-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="detailed-profile-popup-header">
              <h2 className="detailed-profile-popup-title">Profile Details</h2>
              <button
                className="profile-popup-close"
                type="button"
                aria-label="Close Profile"
                onClick={() => setProfileInfo(null)}
              >
                <X size={20}></X>
              </button>
            </div>
            <div className="profile-picture">
              <UserRound size={65} aria-hidden="true" />
            </div>
            <div className="detailed-profile-contact-details">
              <span className="detailed-phone-number cursor-pointer hover:underline hover:text-cyan-500">
                1234567890
              </span>
              <span className="detailed-email_id cursor-pointer hover:underline hover:text-purple-400">
                abc@email.xyz
              </span>
            </div>
          </section>
        </div>
      )}
    </section>
  );
};

export default DetailedChat;
