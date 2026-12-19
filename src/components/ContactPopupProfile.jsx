import { useEffect, useRef } from "react";
import {
  Check,
  Mail,
  MessageCircle,
  Pencil,
  Phone,
  TriangleAlert,
  UserRound,
  X,
} from "lucide-react";

import "../CSS/privateCSS/contactPopupProfile.css";

const getContactValue = (contact, type) => {
  const channelValue = contact.channels?.find(
    (channel) => channel.type === type,
  )?.value;

  if (channelValue) return channelValue;

  return type === "email"
    ? contact.email || "Not available"
    : contact.phoneNumber || contact.phone || "Not available";
};

const getContactInitials = (name) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

const ContactPopupProfile = ({
  contact,
  currentUserId,
  messages = [],
  onClose,
  onEditContact,
}) => {
  const closeButtonRef = useRef(null);

  useEffect(() => {
    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  if (!contact) return null;

  const contactName = contact.name || "Contact";
  const isVerified = typeof contact.verified === "boolean";
  const verificationLabel = isVerified
    ? contact.verified
      ? "Verified account"
      : "Unverified account"
    : "Verification status unavailable";
  const VerificationIcon = isVerified
    ? contact.verified
      ? Check
      : TriangleAlert
    : null;

  return (
    <div
      className="contact-popup-profile-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        className="contact-popup-profile-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="contact-popup-profile-title"
      >
        <header className="contact-popup-profile-header">
          <div className="contact-popup-profile-heading">
            <p>CONTACT CHAT</p>
            <h2 id="contact-popup-profile-title">{contactName}</h2>
          </div>
          <div className="contact-popup-profile-actions">
            {onEditContact && (
              <button
                className="contact-popup-profile-edit"
                type="button"
                onClick={() => onEditContact(contact)}
              >
                <Pencil size={16} aria-hidden="true" />
                <span>Edit contact</span>
              </button>
            )}
            <button
              ref={closeButtonRef}
              className="contact-popup-profile-close"
              type="button"
              aria-label="Close contact details"
              onClick={onClose}
            >
              <X size={19} aria-hidden="true" />
            </button>
          </div>
        </header>

        <div className="contact-popup-profile-content">
          <aside className="contact-popup-profile-sidebar">
            <div className="contact-popup-profile-identity">
              <div className="contact-popup-profile-avatar" aria-hidden="true">
                {contact.profileImage ? (
                  <img src={contact.profileImage} alt="" />
                ) : (
                  <span>{getContactInitials(contactName) || <UserRound size={32} />}</span>
                )}
              </div>
              <h3>{contactName}</h3>
              <p className="contact-popup-profile-status">
                {VerificationIcon && (
                  <VerificationIcon
                    className={contact.verified ? "is-verified" : "is-unverified"}
                    size={16}
                    aria-hidden="true"
                  />
                )}
                {verificationLabel}
              </p>
            </div>

            <section
              className="contact-popup-profile-details"
              aria-labelledby="contact-popup-details-title"
            >
              <h3 id="contact-popup-details-title">Contact details</h3>
              <div className="contact-popup-profile-detail">
                <span className="contact-popup-profile-detail-icon">
                  <Mail size={17} aria-hidden="true" />
                </span>
                <div>
                  <span>Email address</span>
                  <strong>{getContactValue(contact, "email")}</strong>
                </div>
              </div>
              <div className="contact-popup-profile-detail">
                <span className="contact-popup-profile-detail-icon">
                  <Phone size={17} aria-hidden="true" />
                </span>
                <div>
                  <span>Mobile number</span>
                  <strong>{getContactValue(contact, "phone")}</strong>
                </div>
              </div>
              {contact.username && (
                <div className="contact-popup-profile-detail">
                  <span className="contact-popup-profile-detail-icon">
                    <UserRound size={17} aria-hidden="true" />
                  </span>
                  <div>
                    <span>Username</span>
                    <strong>{contact.username}</strong>
                  </div>
                </div>
              )}
            </section>
          </aside>

          <section
            className="contact-popup-profile-chat"
            aria-labelledby="contact-popup-chat-title"
          >
            <div className="contact-popup-profile-chat-header">
              <div>
                <h3 id="contact-popup-chat-title">Conversation</h3>
                <p>{messages.length} {messages.length === 1 ? "message" : "messages"}</p>
              </div>
              <MessageCircle size={19} aria-hidden="true" />
            </div>

            <div className="contact-popup-profile-messages" aria-live="polite">
              {messages.length === 0 ? (
                <div className="contact-popup-profile-empty">
                  <MessageCircle size={25} aria-hidden="true" />
                  <strong>No messages to show</strong>
                  <span>Conversation history will appear here.</span>
                </div>
              ) : (
                messages.map((message, index) => {
                  const isSent = message.senderId === currentUserId;
                  const messageId = message._id || `${message.senderId}-${index}`;
                  const sentAt = message.createdAt
                    ? new Date(message.createdAt)
                    : null;
                  const sentAtLabel =
                    sentAt && !Number.isNaN(sentAt.getTime())
                      ? sentAt.toLocaleString()
                      : "";

                  return (
                    <article
                      className={`contact-popup-profile-message${isSent ? " is-sent" : " is-received"}`}
                      key={messageId}
                    >
                      <span className="contact-popup-profile-message-sender">
                        {isSent ? "You" : contactName}
                      </span>
                      <p>{message.text}</p>
                      {sentAtLabel && (
                        <time dateTime={sentAt.toISOString()}>{sentAtLabel}</time>
                      )}
                    </article>
                  );
                })
              )}
            </div>
          </section>
        </div>
      </section>
    </div>
  );
};

export default ContactPopupProfile;
