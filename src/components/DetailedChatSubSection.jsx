import React, { useState, useEffect, useRef } from "react";

import {
  getConversationId,
  writeChatCache,
  readChatCache,
} from "../utils/chatCache";

import "../CSS/privateCSS/detailedSubSection.css";
import { API_BASE_URL } from "../api/api_config";

import { io } from "socket.io-client";
import { MessageCircle, ChevronDown } from "lucide-react";

const DetailedChatSubSection = ({
  currentUserId,
  messages,
  setMessages,
  socketRef,
  contactId,
  chatContentRef,
  error,
  setError,
  setStatus,
  isSelectedMode,
  setIsSelectedMode,
  selectedMsgIds,
  setSelectedMsgIds,
  handleToggleSelectionMode,
}) => {
  const [openMessageMenu, setopenMessageMenuId] = useState(null);

  const conversationId = getConversationId(currentUserId, contactId);
  const messageRef = useRef(messages);

  const openMenuMessage = messages.find((item) => item._id === openMessageMenu);

  useEffect(() => {
    const socket = io(API_BASE_URL, { withCredentials: true });
    // const socket = io("http://localhost:5000", { withCredentials: true });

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

    socket.on("messageConsiderUpdated", ({ messageId, considered }) => {
      const updatedMessages = messageRef.current.map((item) => {
        if (item._id !== messageId) return item;

        const ids = new Set((item.considerBy ?? []).map(String));
        if (considered) ids.add(String(currentUserId));
        else ids.delete(String(currentUserId));

        return { ...item, considerBy: [...ids] };
      });

      messageRef.current = updatedMessages;
      setMessages(updatedMessages);
      saveCachedMessages(updatedMessages);
      setopenMessageMenuId(null);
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

    socket.on("messagesDeleted", ({ messageIds }) => {
      removeMessagesbyIds(messageIds);
    });

    socket.on("messagesHiddenForMe", ({ messageIds }) => {
      removeMessagesbyIds(messageIds);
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

  const toggleMsgSelection = (messageId) => {
    setSelectedMsgIds((current) => {
      const next = new Set(current);

      if (next.has(messageId)) next.delete(messageId);
      else next.add(messageId);

      return next;
    });
  };

  const handleDeleteSelectedMsgs = (mode) => {
    const messageIds = [...selectedMsgIds];

    if (messageIds.length === 0) return;

    if (!socketRef.current?.connected) {
      setError("Connection failed, make sure your connection is working.");
      return;
    }
    const prompt =
      mode === "forEveryone"
        ? "Delete selected messages for everyone?"
        : "Delete selected messages for me?";

    if (!window.confirm(prompt)) return;

    setError("");
    socketRef.current.emit("deleteSelectedMessages", {
      messageIds,
      mode,
    });
  };

  const saveCachedMessages = (updatedMessages) => {
    const cache = readChatCache(currentUserId);
    writeChatCache(currentUserId, {
      ...cache,
      [conversationId]: updatedMessages,
    });
  };

  const removeMessagesbyIds = (messageIds) => {
    const idsToBeRemoved = new Set(messageIds);
    const updateMessages = messageRef.current.filter(
      (item) => !idsToBeRemoved.has(item._id),
    );
    messageRef.current = updateMessages;
    setMessages(updateMessages);
    saveCachedMessages(updateMessages);
    setSelectedMsgIds(new Set());
    setIsSelectedMode(false);
  };

  const handleSelectChatMessage = () => {};

  const handleEditChatMessage = () => {};

  const isConsidered =
    openMenuMessage?.considerBy?.some(
      (id) => String(id) === String(currentUserId),
    ) ?? false;

  const handleMarkConsiderMessage = () => {
    if (!openMenuMessage) return;

    if (!socketRef.current?.connected) {
      setError("Connection failed!");
      return;
    }
    setError("");
    socketRef.current.emit("setMessageConsidered", {
      messageId: openMenuMessage._id,
      considered: !isConsidered,
    });
  };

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

  const selectedMessages = messages.filter((item) =>
    selectedMsgIds.has(item._id),
  );

  const canDeleteForEveryone =
    selectedMessages.length > 0 &&
    selectedMessages.every((item) => item.senderId === currentUserId);

  return (
    <div className="detailed-chat-subsection">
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
                aria-expanded={openMessageMenu === item._id}
                onClick={() =>
                  setopenMessageMenuId((openId) =>
                    openId === item._id ? null : item._id,
                  )
                }
              >
                <ChevronDown size={18} aria-hidden="true" />
              </button>
            </div>
          ))
        )}
      </div>

      {openMenuMessage && (
        <div
          className="chat-msg-menu-overlay"
          onClick={() => setopenMessageMenuId(null)}
        >
          <div
            className="chat-msg-menu"
            role="menu"
            aria-label="Message options"
            onClick={(event) => event.stopPropagation()}
          >
            {openMenuMessage.senderId === currentUserId && (
              <button
                type="button"
                role="menuitem"
                onClick={handleEditChatMessage}
              >
                Edit
              </button>
            )}
            <button
              type="button"
              role="menuitem"
              onClick={handleSelectChatMessage}
            >
              Select
            </button>
            <button
              type="button"
              role="menuitem"
              onClick={handleMarkConsiderMessage}
            >
              {!isConsidered ? "Mark for Review" : "Unmark from Review"}
            </button>
            <button
              type="button"
              role="menuitem"
              onClick={() => handleDeleteChatMessage(openMenuMessage)}
            >
              Delete
            </button>
            <button
              type="button"
              role="menuitem"
              onClick={() => setopenMessageMenuId(null)}
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {isSelectedMode && (
        <div
          className="selected-messages-toolbar"
          role="group"
          aria-label="Selected message actions"
        >
          <span>{selectedMsgIds.size} selected</span>

          {selectedMsgIds.size > 0 && (
            <>
              {canDeleteForEveryone && (
                <button
                  type="button"
                  onClick={() => handleDeleteSelectedMsgs("forEveryone")}
                >
                  Delete for everyone
                </button>
              )}
              <button
                type="button"
                onClick={() => handleDeleteSelectedMsgs("forMe")}
              >
                Delete for me
              </button>
            </>
          )}

          <button type="button" onClick={handleToggleSelectionMode}>
            Cancel
          </button>
        </div>
      )}

      {error && (
        <p className="detailed-chat-error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
};

export default DetailedChatSubSection;
