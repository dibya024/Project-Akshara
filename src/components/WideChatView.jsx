import { useState, useEffect } from "react";
import { UserRound, LoaderCircle } from "lucide-react";

import { fetchConversations } from "../api/conversations";
import { fetchContacts } from "../api/contacts";

import "../CSS/privateCSS/wideChatView.css";

const WideChatView = ({
  isLoggedin,
  loginUser,
  currentUserId,
  onSelectChat,
}) => {
  const [conversations, setConversations] = useState([]);
  const [contacts, setContacts] = useState([]);
  const [loadError, setLoadError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    setLoadError("");

    fetchConversations(loginUser?.name)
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
  }, [loginUser?.name]);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);

    fetchContacts()
      .then((items) => {
        if (!cancelled) setContacts(items);
      })
      .catch((error) => {
        if (!cancelled) {
          setLoadError(
            error instanceof Error
              ? error.message
              : "Could node load contacts.",
          );
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      setLoading(false);
      cancelled = true;
    };
  }, []);

  return (
    <section className="wide-chat-view" aria-labelledby="wide-chat-view-title">
      <header className="wide-chat-view__header">
        <div>
          <p className="wide-chat-view__eyebrow">YOUR INBOX</p>
          <h1 className="wide-chat-view__title" id="wide-chat-view-title">
            Chats
          </h1>
        </div>
        {!loading && (
          <span className="wide-chat-view__count">
            {contacts.length} conversations
          </span>
        )}
      </header>

      {loadError && <p role="alert">{loadError}</p>}
      {loading && (
        <div className="wide-chat-loading" role="status">
          <LoaderCircle
            className="wide-chat-loading__spiner"
            size={20}
            aria-hidden="true"
          />
          <span>Loading chats...</span>
        </div>
      )}

      <div className="wide-chat-view__grid">
        {contacts.map((contact) => {
          const lastMsg = conversations.find(
            (conversation) => conversation.contactId === contact.id,
          )?.lastMessage;
          const direction =
            lastMsg?.senderId === currentUserId ? "sent" : "received";

          return (
            <button
              className="wide-chat-card"
              key={contact.id}
              type="button"
              onClick={() => onSelectChat(contact)}
              aria-label={`Open chat with ${contact.name}`}
            >
              <span className="wide-chat-card__contact justify-between">
                <span className="wide-chat-card__name">{contact.name}</span>
                <span className="wide-chat-card__avatar" aria-hidden="true">
                  <UserRound size={19} />
                </span>
              </span>
              <span className="wide-chat-card__message">
                {lastMsg && (
                  <span
                    className={`wide-chat-card__direction wide-chat-card__direction--${direction}`}
                  >
                    {direction === "sent" ? "You" : contact.name}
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
