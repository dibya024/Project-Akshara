import { useEffect, useState } from "react";
import {
  Activity,
  BookmarkCheck,
  Heart,
  MessageCircle,
  MessageSquareText,
  MessagesSquare,
  Smile,
  Star,
  UsersRound,
} from "lucide-react";

import {
  fetchPrivateMessages,
  fetchMostFrequentContact,
} from "../api/PrivateMessages";
import "../CSS/privateCSS/privateChatStatistics.css";

const unavailableStatistics = [
  {
    label: "Liked chats",
    detail: "Not available for now",
    Icon: Heart,
  },
  {
    label: "Reacted chats",
    detail: "Not available for now",
    Icon: Smile,
  },
  {
    label: "Important chats",
    detail: "Not available for now",
    Icon: Star,
  },
];

const PrivateChatStatistics = () => {
  const [consideredMessages, setConsideredMessages] = useState([]);
  const [isLoadingConsidered, setIsLoadingConsidered] = useState(true);
  const [consideredError, setConsideredError] = useState("");
  const [mostFreqContact, setMostFreqContact] = useState(null);
  const [isLoadingFreq, setIsLoadingFreq] = useState(true);
  const [fetchFreqError, setFetchFreqError] = useState("");

  useEffect(() => {
    let active = true;

    fetchPrivateMessages()
      .then((items) => {
        if (!active) return;
        if (!Array.isArray(items)) {
          throw new Error("Invalid saved messages response.");
        }
        setConsideredMessages(items);
      })
      .catch((error) => {
        if (active) {
          setConsideredError(
            error instanceof Error
              ? error.message
              : "Unable to load saved messages.",
          );
        }
      })
      .finally(() => {
        if (active) setIsLoadingConsidered(false);
      });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    let active = true;

    fetchMostFrequentContact()
      .then((item) => {
        if (active) setMostFreqContact(item);
      })
      .catch((error) => {
        if (active) {
          setFetchFreqError(
            error instanceof Error
              ? error.message
              : "Unable to load contact activity.",
          );
        }
      })
      .finally(() => {
        if (active) setIsLoadingFreq(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const savedCount = isLoadingConsidered
    ? "Loading..."
    : consideredError
      ? "Unavailable"
      : consideredMessages.length;
  const frequentCount = isLoadingFreq
    ? "Loading..."
    : fetchFreqError
      ? "Unavailable"
      : (mostFreqContact?.messageCount ?? 0);
  const topContactName = fetchFreqError
    ? "Activity unavailable"
    : isLoadingFreq
      ? "Loading..."
      : mostFreqContact?.contactName || "No conversations yet";
  const savedAnalysis = consideredError
    ? "Saved message data is unavailable right now."
    : isLoadingConsidered
      ? "Loading saved message activity..."
      : `${consideredMessages.length} ${
          consideredMessages.length === 1 ? "message is" : "messages are"
        } marked for follow-up.`;
  const activityAnalysis = fetchFreqError
    ? "Conversation activity is unavailable right now."
    : isLoadingFreq
      ? "Loading conversation activity..."
      : mostFreqContact?.contactName
        ? `${mostFreqContact.contactName} has the most messages${
            mostFreqContact.messageCount != null
              ? ` (${mostFreqContact.messageCount})`
              : ""
          }.`
        : "Your most active conversation will appear here as you chat.";

  return (
    <main className="chat-statistics-page">
      <header className="chat-statistics-header">
        <div className="chat-statistics-heading-copy">
          <p className="chat-statistics-eyebrow">YOUR MESSAGES</p>
          <h1>Chat statistics</h1>
          <p className="chat-statistics-description">
            A clear look at your activity, highlights, and saved messages.
          </p>
        </div>
        <div className="chat-statistics-account-label">
          <MessagesSquare size={17} aria-hidden="true" />
          <span>Private chats</span>
        </div>
      </header>

      <section aria-labelledby="chat-statistics-title">
        <div className="chat-statistics-section-heading">
          <div>
            <h2 id="chat-statistics-title">Statistics</h2>
            <p>Available counts and chat collections</p>
          </div>
        </div>
        <div className="chat-statistics-grid" aria-label="Conversation statistics">
          <article className="chat-statistics-card chat-statistics-card--violet">
            <span className="chat-statistics-card-icon" aria-hidden="true">
              <BookmarkCheck size={19} strokeWidth={1.8} />
            </span>
            <div className="chat-statistics-card-copy">
              <span className="chat-statistics-card-label">Under review</span>
              <strong className="chat-statistics-card-value">{savedCount}</strong>
              <span className="chat-statistics-card-detail">
                Messages saved to revisit
              </span>
            </div>
          </article>
          <article className="chat-statistics-card chat-statistics-card--orange">
            <span className="chat-statistics-card-icon" aria-hidden="true">
              <MessageSquareText size={19} strokeWidth={1.8} />
            </span>
            <div className="chat-statistics-card-copy">
              <span className="chat-statistics-card-label">Top conversation</span>
              <strong className="chat-statistics-card-value">{frequentCount}</strong>
              <span className="chat-statistics-card-detail">
                {isLoadingFreq
                  ? "Finding your most active chat"
                  : fetchFreqError
                    ? "Activity unavailable"
                    : mostFreqContact?.contactName || "No conversations yet"}
              </span>
            </div>
          </article>
          {unavailableStatistics.map(({ label, detail, Icon }) => (
            <article
              className="chat-statistics-card chat-statistics-card--unavailable"
              key={label}
            >
              <span className="chat-statistics-card-icon" aria-hidden="true">
                <Icon size={19} strokeWidth={1.8} />
              </span>
              <div className="chat-statistics-card-copy">
                <span className="chat-statistics-card-label">{label}</span>
                <strong className="chat-statistics-card-value">
                  Not available
                </strong>
                <span className="chat-statistics-card-detail">{detail}</span>
              </div>
            </article>
          ))}
        </div>
        {(consideredError || fetchFreqError) && (
          <p className="chat-statistics-inline-error" role="alert">
            {consideredError || fetchFreqError}
          </p>
        )}
      </section>

      <section
        className="chat-statistics-analysis"
        aria-labelledby="chat-analysis-title"
      >
        <div className="chat-statistics-analysis-heading">
          <span className="chat-statistics-analysis-icon" aria-hidden="true">
            <Activity size={19} />
          </span>
          <div>
            <p>INSIGHTS</p>
            <h2 id="chat-analysis-title">Analysis</h2>
          </div>
        </div>
        <div className="chat-statistics-analysis-grid">
          <article>
            <span className="chat-statistics-analysis-label">
              <UsersRound size={15} aria-hidden="true" />
              Most active contact
            </span>
            <strong>{topContactName}</strong>
            <p>{activityAnalysis}</p>
          </article>
          <article>
            <span className="chat-statistics-analysis-label">
              <MessageCircle size={15} aria-hidden="true" />
              Follow-up activity
            </span>
            <strong>
              {isLoadingConsidered
                ? "Loading..."
                : consideredError
                  ? "Unavailable"
                  : `${consideredMessages.length} ${
                      consideredMessages.length === 1 ? "saved message" : "saved messages"
                    }`}
            </strong>
            <p>{savedAnalysis}</p>
          </article>
        </div>
      </section>

      <section
        className="chat-statistics-saved"
        aria-labelledby="saved-messages-title"
      >
        <div className="chat-statistics-saved-heading">
          <div>
            <h2 id="saved-messages-title">Under review</h2>
            <p>Messages you marked to come back to</p>
          </div>
          <span className="chat-statistics-count">
            {isLoadingConsidered
              ? "Loading"
              : consideredError
                ? "Unavailable"
                : `${consideredMessages.length} ${
                    consideredMessages.length === 1 ? "message" : "messages"
                  }`}
          </span>
        </div>

        {isLoadingConsidered ? (
          <p className="chat-statistics-state" role="status">
            Loading saved messages...
          </p>
        ) : consideredError ? (
          <p
            className="chat-statistics-state chat-statistics-state--error"
            role="alert"
          >
            {consideredError}
          </p>
        ) : consideredMessages.length > 0 ? (
          <ul className="chat-statistics-message-list">
            {consideredMessages.map((message) => {
              const date = message.createdAt ? new Date(message.createdAt) : null;
              const validDate = date && !Number.isNaN(date.getTime());

              return (
                <li className="chat-statistics-message" key={message._id}>
                  <div className="chat-statistics-message-header">
                    <strong>{message.contactName || "Conversation message"}</strong>
                    {validDate && (
                      <time dateTime={date.toISOString()}>
                        {date.toLocaleString()}
                      </time>
                    )}
                  </div>
                  <p>{message.text}</p>
                </li>
              );
            })}
          </ul>
        ) : (
          <div className="chat-statistics-empty">
            <span className="chat-statistics-empty-icon" aria-hidden="true">
              <BookmarkCheck size={22} strokeWidth={1.7} />
            </span>
            <h3>No saved messages yet</h3>
            <p>
              Messages you mark as “Under Consideration” in a chat will appear here.
            </p>
          </div>
        )}
      </section>
    </main>
  );
};

export default PrivateChatStatistics;
