import { useState, useEffect } from "react";
import {
  BookmarkCheck,
  ChevronRight,
  Clock3,
  Inbox,
  MessagesSquare,
  Send,
  Trash2,
  UsersRound,
} from "lucide-react";

import {
  fetchPrivateMessages,
  fetchMostFrequentContact,
} from "../api/PrivateMessages";
import "../CSS/privateCSS/privateChatStatistics.css";

const sections = [
  {
    id: "consideration",
    label: "Under Review",
    description: "Messages you marked to revisit",
    Icon: BookmarkCheck,
  },
  {
    id: "deleted",
    label: "Recently deleted",
    description: "Messages removed from your view",
    Icon: Trash2,
  },
];

const PrivateChatStatistics = () => {
  const [activeSection, setActiveSection] = useState("consideration");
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
        if (active) setConsideredMessages(items);
      })
      .catch((error) => {
        if (active) {
          setConsideredError(
            error instanceof Error ? error.message : "Unable to load messages!",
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
              : "Unable to load most frequent contact!",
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

  const activeSectionDetails = sections.find(
    (section) => section.id === activeSection,
  );
  const ActiveSectionIcon = activeSectionDetails.Icon;

  const statistics = [
    {
      label: "Messages sent",
      detail: "Your outgoing messages",
      Icon: Send,
      tone: "orange",
      label_stats: 0,
    },
    {
      label: "Messages received",
      detail: "Messages from your contacts",
      Icon: Inbox,
      tone: "cyan",
      label_stats: 0,
    },
    {
      label: "Under consideration",
      detail: "Saved to come back to",
      Icon: BookmarkCheck,
      tone: "violet",
      label_stats: consideredMessages.length,
    },
    {
      label: "Most frequent contact",
      detail: "Based on conversation activity",
      Icon: UsersRound,
      tone: "green",
      label_stats: isLoadingFreq
        ? "Loading..."
        : fetchFreqError
          ? "Unavailable"
          : (mostFreqContact?.contactName ?? "none"),
    },
  ];

  return (
    <main className="chat-statistics-page">
      <header className="chat-statistics-header">
        <div className="chat-statistics-heading-copy">
          <p className="chat-statistics-eyebrow">MESSAGING INSIGHTS</p>
          <h1>Chat statistics</h1>
          <p className="chat-statistics-description">
            A clear overview of your messages and conversation activity.
          </p>
        </div>
        <div className="chat-statistics-account-label">
          <MessagesSquare size={17} aria-hidden="true" />
          <span>Your conversations</span>
        </div>
      </header>

      <section
        className="chat-statistics-grid"
        aria-label="Conversation statistics"
      >
        {statistics.map(({ label, detail, Icon, tone, label_stats }) => (
          <article
            className={`chat-statistics-card chat-statistics-card--${tone}`}
            key={label}
          >
            <span className="chat-statistics-card-icon" aria-hidden="true">
              <Icon size={19} strokeWidth={1.8} />
            </span>
            <div className="chat-statistics-card-copy">
              <span className="chat-statistics-card-label">{label}</span>

              <strong className="chat-statistics-card-value">
                {label_stats}
              </strong>
              <span className="chat-statistics-card-detail">{detail}</span>
            </div>
          </article>
        ))}
      </section>

      <section className="chat-statistics-activity">
        <div
          className="chat-statistics-tabs"
          role="tablist"
          aria-label="Message lists"
        >
          {sections.map(({ id, label, Icon }) => (
            <button
              className={`chat-statistics-tab${activeSection === id ? " is-active" : ""}`}
              id={`chat-statistics-tab-${id}`}
              type="button"
              role="tab"
              aria-selected={activeSection === id}
              aria-controls="chat-statistics-panel"
              tabIndex={activeSection === id ? 0 : -1}
              key={id}
              onClick={() => setActiveSection(id)}
            >
              <Icon size={17} aria-hidden="true" />
              <span>{label}</span>
              <ChevronRight
                className="chat-statistics-tab-arrow"
                size={15}
                aria-hidden="true"
              />
            </button>
          ))}
        </div>

        <div
          className="chat-statistics-panel"
          id="chat-statistics-panel"
          role="tabpanel"
          aria-labelledby={`chat-statistics-tab-${activeSection}`}
          tabIndex={0}
        >
          <div className="chat-statistics-panel-heading">
            <div className="chat-statistics-panel-title">
              <span className="chat-statistics-panel-icon" aria-hidden="true">
                <ActiveSectionIcon size={18} />
              </span>
              <div>
                <h2>{activeSectionDetails.label}</h2>
                <p>{activeSectionDetails.description}</p>
              </div>
            </div>
            <span className="chat-statistics-count">
              {activeSection === "consideration"
                ? isLoadingConsidered
                  ? "Loading..."
                  : consideredError
                    ? "Unavailable"
                    : `${consideredMessages.length} messages`
                : "— messages"}
            </span>
          </div>

          {activeSection === "consideration" && isLoadingConsidered ? (
            <p className="chat-statistics-state" role="status">
              Loading considered messages...
            </p>
          ) : activeSection === "consideration" && consideredError ? (
            <p
              className="chat-statistics-state chat-statistics-state--error"
              role="alert"
            >
              {consideredError}
            </p>
          ) : activeSection === "consideration" &&
            consideredMessages.length > 0 ? (
            <ul className="chat-statistics-message-list">
              {consideredMessages.map((message) => (
                <li className="chat-statistics-message" key={message._id}>
                  <div className="chat-statistics-message-header">
                    <div>
                      <strong>{message.sender}</strong>
                      <strong>-</strong>
                      <strong>{message.receiver}</strong>
                    </div>
                    <time dateTime={message.createdAt}>
                      {new Date(message.createdAt).toLocaleString()}
                    </time>
                  </div>
                  <p>{message.text}</p>
                </li>
              ))}
            </ul>
          ) : (
            <div className="chat-statistics-empty">
              <span className="chat-statistics-empty-icon" aria-hidden="true">
                {activeSection === "consideration" ? (
                  <BookmarkCheck size={23} strokeWidth={1.7} />
                ) : (
                  <Clock3 size={23} strokeWidth={1.7} />
                )}
              </span>
              <h3>
                {activeSection === "consideration"
                  ? "Your follow-up list will appear here"
                  : "Your recently deleted messages will appear here"}
              </h3>
              <p>
                {activeSection === "consideration"
                  ? 'Messages you mark as "Under Consideration" in a chat will be collected here.'
                  : "Messages you remove from your view will be collected here when message history is connected."}
              </p>
            </div>
          )}
        </div>
      </section>
    </main>
  );
};

export default PrivateChatStatistics;
