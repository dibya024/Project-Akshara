import { useEffect, useRef, useState } from "react";
import {
  Archive,
  ArrowUpRight,
  Check,
  FileText,
  Home,
  Image,
  Link2,
  LockKeyhole,
  Pencil,
  Save,
  ShieldCheck,
  TriangleAlert,
  UserRound,
  X,
} from "lucide-react";

import "../CSS/privateCSS/contactPopupProfile.css";

const getContactInitials = (name) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

const getSavedProfile = (contact) => {
  const defaults = {
    referenceName: contact?.referenceName ?? contact?.name ?? "",
    relationshipType: contact?.relationshipType ?? "",
    error: "",
  };

  if (!contact?.id) return defaults;

  try {
    const saved = window.localStorage.getItem(
      `akshara:contact-profile:${contact.id}`,
    );
    if (!saved) return defaults;

    const preferences = JSON.parse(saved);
    return {
      referenceName:
        typeof preferences.referenceName === "string"
          ? preferences.referenceName
          : defaults.referenceName,
      relationshipType:
        typeof preferences.relationshipType === "string"
          ? preferences.relationshipType
          : defaults.relationshipType,
      error: "",
    };
  } catch {
    return {
      ...defaults,
      error: "Could not load saved contact details from this browser.",
    };
  }
};

const getSafeExternalUrl = (value) => {
  if (typeof value !== "string" || !value.trim()) return null;

  try {
    const url = new URL(value.startsWith("http") ? value : `https://${value}`);
    return url.protocol === "https:" || url.protocol === "http:"
      ? url.href
      : null;
  } catch {
    return null;
  }
};

const relationshipTypes = [
  "Close friend",
  "Friend",
  "Relative",
  "Colleague",
  "Acquaintance",
  "Other",
];

const navigationItems = [
  { id: "home", label: "Home", Icon: Home },
  { id: "edit", label: "Edit contact", Icon: Pencil },
  { id: "deleted", label: "Deleted chat history", Icon: Archive },
  { id: "security", label: "Verification & security", Icon: ShieldCheck },
  { id: "media", label: "Photos & files", Icon: Image },
  { id: "social", label: "Social media links", Icon: Link2 },
];

const ContactPopupProfile = ({
  contact,
  messages = [],
  deletedChats: providedDeletedChats = [],
  onClose,
  onEditContact,
}) => {
  const closeButtonRef = useRef(null);
  const [savedProfile] = useState(() => getSavedProfile(contact));
  const [referenceName, setReferenceName] = useState(
    savedProfile.referenceName,
  );
  const [relationshipType, setRelationshipType] = useState(
    savedProfile.relationshipType,
  );
  const [draftReferenceName, setDraftReferenceName] = useState(
    savedProfile.referenceName,
  );
  const [draftRelationshipType, setDraftRelationshipType] = useState(
    savedProfile.relationshipType,
  );
  const [activeSection, setActiveSection] = useState("home");
  const [profileError, setProfileError] = useState(savedProfile.error);

  useEffect(() => {
    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  if (!contact) return null;

  const accountName = contact.name || "Contact";
  const displayName = referenceName.trim() || accountName;
  const isVerified = typeof contact.verified === "boolean";
  const verificationLabel = isVerified
    ? contact.verified
      ? "Verified account"
      : "Unverified account"
    : "Verification status unavailable";
  const deletedChats =
    Array.isArray(providedDeletedChats) && providedDeletedChats.length
      ? providedDeletedChats
      : Array.isArray(contact.deletedChats) && contact.deletedChats.length
        ? contact.deletedChats
        : Array.isArray(messages)
          ? messages.filter((message) => message.isDeleted || message.deletedAt)
          : [];
  const sharedItems = Array.isArray(contact.sharedFiles)
    ? contact.sharedFiles
    : Array.isArray(contact.photosAndFiles)
      ? contact.photosAndFiles
      : [];
  const socialLinks = Array.isArray(contact.socialLinks)
    ? contact.socialLinks
    : contact.socialLinks && typeof contact.socialLinks === "object"
      ? Object.entries(contact.socialLinks).map(([platform, url]) => ({
          platform,
          url,
        }))
      : [];
  const securityStatus =
    contact.securityStatus ?? contact.security?.status ?? null;

  const handleSaveContact = (event) => {
    event.preventDefault();
    const nextReferenceName = draftReferenceName.trim();

    if (!nextReferenceName) {
      setProfileError("Enter a reference name to continue.");
      return;
    }

    const updatedContact = {
      ...contact,
      referenceName: nextReferenceName,
      relationshipType: draftRelationshipType,
    };

    try {
      if (contact.id) {
        window.localStorage.setItem(
          `akshara:contact-profile:${contact.id}`,
          JSON.stringify({
            referenceName: nextReferenceName,
            relationshipType: draftRelationshipType,
          }),
        );
      }
    } catch {
      setProfileError("Could not save contact details in this browser.");
      return;
    }

    try {
      onEditContact?.(updatedContact);
    } catch {
      setProfileError("Saved locally, but could not update the contact list.");
      return;
    }

    setReferenceName(nextReferenceName);
    setRelationshipType(draftRelationshipType);
    setDraftReferenceName(nextReferenceName);
    setActiveSection("home");
    setProfileError("");
  };

  const handleCancelEdit = () => {
    setDraftReferenceName(referenceName);
    setDraftRelationshipType(relationshipType);
    setProfileError("");
    setActiveSection("home");
  };

  const renderHome = () => (
    <div className="contact-popup-profile-home">
      <div
        className="contact-popup-profile-connection"
        role="img"
        aria-label={`Connection between you and ${displayName}`}
      >
        <div
          className="contact-popup-profile-connection-avatars"
          aria-hidden="true"
        >
          <span className="contact-popup-profile-connection-avatar is-you">
            <UserRound size={25} aria-hidden="true" />
          </span>
          <span className="contact-popup-profile-connection-avatar is-contact">
            {contact.profileImage ? (
              <img src={contact.profileImage} alt="" />
            ) : (
              <span>
                {getContactInitials(displayName) || <UserRound size={25} />}
              </span>
            )}
          </span>
        </div>
      </div>
    </div>
  );

  const renderEdit = () => (
    <section className="contact-popup-profile-panel">
      <div className="contact-popup-profile-panel-heading">
        <span className="contact-popup-profile-panel-icon">
          <Pencil size={19} aria-hidden="true" />
        </span>
        <div>
          <p className="contact-popup-profile-kicker">PERSONALIZE</p>
          <h3>Edit contact</h3>
          <p>Set a private reference name and relationship for this contact.</p>
        </div>
      </div>
      <form
        className="contact-popup-profile-edit-form"
        onSubmit={handleSaveContact}
      >
        <label>
          <span>Reference name</span>
          <input
            value={draftReferenceName}
            onChange={(event) => setDraftReferenceName(event.target.value)}
            maxLength={80}
            required
          />
          <small>
            This changes your label for them, not their account name.
          </small>
        </label>
        <label>
          <span>Relationship</span>
          <select
            value={draftRelationshipType}
            onChange={(event) => setDraftRelationshipType(event.target.value)}
          >
            <option value="">Select relationship</option>
            {relationshipTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </label>
        {profileError && (
          <p className="contact-popup-profile-error" role="alert">
            {profileError}
          </p>
        )}
        <div className="contact-popup-profile-form-actions">
          <button
            className="contact-popup-profile-secondary-button"
            type="button"
            onClick={handleCancelEdit}
          >
            Cancel
          </button>
          <button className="contact-popup-profile-save" type="submit">
            <Save size={16} aria-hidden="true" />
            <span>Save changes</span>
          </button>
        </div>
      </form>
    </section>
  );

  const renderDeletedChats = () => (
    <section className="contact-popup-profile-panel">
      <div className="contact-popup-profile-panel-heading">
        <span className="contact-popup-profile-panel-icon">
          <Archive size={19} aria-hidden="true" />
        </span>
        <div>
          <p className="contact-popup-profile-kicker">HISTORY</p>
          <h3>Deleted chat history</h3>
          <p>Deleted conversations associated with this contact.</p>
        </div>
      </div>
      {deletedChats.length ? (
        <div className="contact-popup-profile-record-list">
          {deletedChats.map((chat, index) => {
            const text =
              chat.text ?? chat.lastMessage?.text ?? "Deleted conversation";
            const id = chat._id ?? chat.id ?? `deleted-chat-${index}`;
            const deletedAt = chat.deletedAt ?? chat.createdAt;
            const date =
              deletedAt && !Number.isNaN(new Date(deletedAt).getTime())
                ? new Date(deletedAt)
                : null;

            return (
              <article className="contact-popup-profile-record" key={id}>
                <Archive size={17} aria-hidden="true" />
                <div>
                  <strong>{text}</strong>
                  {date && (
                    <time dateTime={date.toISOString()}>
                      {date.toLocaleString()}
                    </time>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="contact-popup-profile-empty">
          <Archive size={27} aria-hidden="true" />
          <strong>No deleted chats available</strong>
        </div>
      )}
    </section>
  );

  const renderSecurity = () => (
    <section className="contact-popup-profile-panel">
      <div className="contact-popup-profile-panel-heading">
        <span className="contact-popup-profile-panel-icon">
          <ShieldCheck size={19} aria-hidden="true" />
        </span>
        <div>
          <p className="contact-popup-profile-kicker">ACCOUNT DETAILS</p>
          <h3>Verification &amp; security</h3>
          <p>Review the status information available for this contact.</p>
        </div>
      </div>
      <div className="contact-popup-profile-status-grid">
        <article className="contact-popup-profile-status-card">
          <span
            className={`contact-popup-profile-status-icon${contact.verified ? " is-verified" : contact.verified === false ? " is-unverified" : ""}`}
          >
            {contact.verified === true ? (
              <Check size={19} aria-hidden="true" />
            ) : (
              <TriangleAlert size={19} aria-hidden="true" />
            )}
          </span>
          <div>
            <span>Verification</span>
            <strong>{verificationLabel}</strong>
          </div>
        </article>
        <article className="contact-popup-profile-status-card">
          <span className="contact-popup-profile-status-icon">
            <LockKeyhole size={19} aria-hidden="true" />
          </span>
          <div>
            <span>Security status</span>
            <strong>{securityStatus || "Security status unavailable"}</strong>
          </div>
        </article>
      </div>
    </section>
  );

  const renderMedia = () => (
    <section className="contact-popup-profile-panel">
      <div className="contact-popup-profile-panel-heading">
        <span className="contact-popup-profile-panel-icon">
          <Image size={19} aria-hidden="true" />
        </span>
        <div>
          <p className="contact-popup-profile-kicker">SHARED WITH YOU</p>
          <h3>Photos &amp; files</h3>
        </div>
      </div>
      {sharedItems.length ? (
        <div className="contact-popup-profile-media-grid">
          {sharedItems.map((item, index) => {
            const url = getSafeExternalUrl(item.url ?? item.src);
            const name =
              item.name ?? item.filename ?? `Shared item ${index + 1}`;
            const isImage =
              item.type?.startsWith("image/") ||
              /\.(png|jpe?g|gif|webp|svg)(\?.*)?$/i.test(url ?? "");

            return (
              <article
                className="contact-popup-profile-media-item"
                key={item.id ?? item._id ?? `${name}-${index}`}
              >
                {isImage && url ? (
                  <img src={url} alt={name} />
                ) : (
                  <span className="contact-popup-profile-media-file">
                    <FileText size={23} aria-hidden="true" />
                  </span>
                )}
                <strong>{name}</strong>
                {url && (
                  <a href={url} target="_blank" rel="noreferrer">
                    Open file <ArrowUpRight size={13} aria-hidden="true" />
                  </a>
                )}
              </article>
            );
          })}
        </div>
      ) : (
        <div className="contact-popup-profile-empty">
          <Image size={27} aria-hidden="true" />
          <strong>No photos or files to show</strong>
        </div>
      )}
    </section>
  );

  const renderSocialLinks = () => (
    <section className="contact-popup-profile-panel">
      <div className="contact-popup-profile-panel-heading">
        <span className="contact-popup-profile-panel-icon">
          <Link2 size={19} aria-hidden="true" />
        </span>
        <div>
          <p className="contact-popup-profile-kicker">ELSEWHERE</p>
          <h3>Social media links</h3>
        </div>
      </div>
      {socialLinks.length ? (
        <div className="contact-popup-profile-social-list">
          {socialLinks.map((item, index) => {
            const href = getSafeExternalUrl(
              typeof item === "string" ? item : (item.url ?? item.href),
            );
            const platform =
              typeof item === "string"
                ? href
                  ? new URL(href).hostname
                  : "Social profile"
                : (item.platform ?? item.name ?? "Social profile");

            return (
              <article
                className="contact-popup-profile-social-item"
                key={item.id ?? item._id ?? `${platform}-${index}`}
              >
                <span className="contact-popup-profile-panel-icon">
                  <Link2 size={17} aria-hidden="true" />
                </span>
                <strong>{platform}</strong>
                {href ? (
                  <a
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Open ${platform}`}
                  >
                    <ArrowUpRight size={17} aria-hidden="true" />
                  </a>
                ) : (
                  <span className="contact-popup-profile-invalid-link">
                    Link unavailable
                  </span>
                )}
              </article>
            );
          })}
        </div>
      ) : (
        <div className="contact-popup-profile-empty">
          <Link2 size={27} aria-hidden="true" />
          <strong>No social links available</strong>
          <span>Linked social profiles will appear here when available.</span>
        </div>
      )}
    </section>
  );

  const activeSectionContent = {
    home: renderHome,
    edit: renderEdit,
    deleted: renderDeletedChats,
    security: renderSecurity,
    media: renderMedia,
    social: renderSocialLinks,
  }[activeSection]();

  const activeItem = navigationItems.find((item) => item.id === activeSection);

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
            <p>CONTACT PROFILE</p>
          </div>
          <button
            ref={closeButtonRef}
            className="contact-popup-profile-close"
            type="button"
            aria-label="Close contact details"
            onClick={onClose}
          >
            <X size={19} aria-hidden="true" />
          </button>
        </header>

        <div className="contact-popup-profile-layout">
          <aside className="contact-popup-profile-sidebar">
            <div className="contact-popup-profile-sidebar-identity">
              <span className="contact-popup-profile-sidebar-avatar">
                {contact.profileImage ? (
                  <img src={contact.profileImage} alt="" />
                ) : (
                  <span>
                    {getContactInitials(displayName) || <UserRound size={24} />}
                  </span>
                )}
              </span>
              <strong>{displayName}</strong>
              <span>{relationshipType || "Contact"}</span>
            </div>
            <nav
              className="contact-popup-profile-nav"
              aria-label="Contact profile sections"
            >
              {navigationItems.map(({ id, label, Icon }) => (
                <button
                  className={`contact-popup-profile-nav-item${activeSection === id ? " is-active" : ""}`}
                  key={id}
                  type="button"
                  aria-current={activeSection === id ? "page" : undefined}
                  onClick={() => {
                    if (id === "edit") {
                      setDraftReferenceName(referenceName);
                      setDraftRelationshipType(relationshipType);
                    }
                    setProfileError("");
                    setActiveSection(id);
                  }}
                >
                  <Icon size={18} aria-hidden="true" />
                  <span>{label}</span>
                </button>
              ))}
            </nav>
          </aside>

          <main className="contact-popup-profile-main">
            <div className="contact-popup-profile-main-heading">
              <h3>{activeItem?.label ?? "Home"}</h3>
              <p className="contact-popup-profile-kicker">{displayName}</p>
            </div>
            <div
              className="contact-popup-profile-main-content"
              key={activeSection}
            >
              {activeSectionContent}
            </div>
          </main>
        </div>
      </section>
    </div>
  );
};

export default ContactPopupProfile;
