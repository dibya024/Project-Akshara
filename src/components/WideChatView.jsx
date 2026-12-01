import { useState, useEffect } from "react";
import { UserRound } from "lucide-react";

import { chatContacts } from "./chatContacts";
import { fetchConversations } from "../api/conversations";

import "../CSS/wideChatView.css";

const WideChatView = ({ isLoggedin, currentUser, onSelectChat }) => {
  const contacts = chatContacts.filter(
    ({ label }) => label !== currentUser?.trim(),
  );

  const [conversations, setConversations] = useState([]);
  const [loadError, setLoadError] = useState("");

  useEffect(() => {
    let cancelled = false;
    setLoadError("");

    fetchConversations(currentUser)
      .then((data) => {
        if (!cancelled) setConversations(data);
      })
      .catch((error) => {
        if (!cancelled) {
          setLoadError(
            error instanceof Error
              ? error.message
              : "Could node load conversations.",
          );
        }
      });
    return () => {
      cancelled = true;
    };
  }, [currentUser]);

  return (
    <section className="wide-chat-view" aria-labelledby="wide-chat-view-title">
      <header className="wide-chat-view__header">
        <div>
          <p className="wide-chat-view__eyebrow">YOUR INBOX</p>
          <h1 className="wide-chat-view__title" id="wide-chat-view-title">
            Chats
          </h1>
        </div>
        <span className="wide-chat-view__count">
          {contacts.length} conversations
        </span>
      </header>

      {loadError && <p role="alert">{loadError}</p>}

      <div className="wide-chat-view__grid">
        {contacts.map(({ label }) => {
          const lastMsg = conversations.find(
            (conversation) => conversation.contactName === label,
          )?.lastMessage;
          const direction =
            lastMsg?.sender === currentUser ? "sent" : "received";

          return (
            <button
              className="wide-chat-card"
              key={label}
              type="button"
              onClick={() => onSelectChat(label)}
              aria-label={`Open chat with ${label}`}
            >
              <span className="wide-chat-card__contact justify-between">
                <span className="wide-chat-card__name">{label}</span>
                <span className="wide-chat-card__avatar" aria-hidden="true">
                  <UserRound size={19} />
                </span>
              </span>
              <span className="wide-chat-card__message">
                {lastMsg && (
                  <span
                    className={`wide-chat-card__direction wide-chat-card__direction--${direction}`}
                  >
                    {direction === "sent" ? "You" : label}
                  </span>
                )}
                <span className="wide-chat-card__preview">
                  {lastMsg?.text ?? "No messages yet!"}
                </span>
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
};

export default WideChatView;
