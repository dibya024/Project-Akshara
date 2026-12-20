import {
  AtSign,
  ExternalLink,
  FileText,
  Image,
  Link2,
  Mail,
  Phone,
  UserRound,
  X,
  Expand,
} from "lucide-react";

import { fetchContacts } from "../api/contacts";

import ContactPopupProfile from "./ContactPopupProfile";
import "../CSS/privateCSS/contactProfile.css";

const getItemUrl = (item) =>
  typeof item === "string" ? item : item?.url || item?.src || "";

const getItemName = (item, fallback) =>
  typeof item === "string"
    ? item.split(/[\\/]/).pop() || fallback
    : item?.name || item?.fileName || fallback;

const ContactProfile = ({
  setProfileInfo,
  contactName,
  contactEmail,
  contactPhoneNumber = "",
  contactUsername = "",
  contactProfileImage = "",
  contactSocialUrl = "",
  sharedMedia = [],
  sharedFiles = [],
}) => {
  const displayName = contactName?.trim() || "Contact";
  const username = (contactUsername || "").trim().replace(/^@/, "");
  const initials = displayName
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
  const mediaItems = Array.isArray(sharedMedia) ? sharedMedia : [];
  const fileItems = Array.isArray(sharedFiles) ? sharedFiles : [];
  const socialUrl = /^https?:\/\//i.test(contactSocialUrl)
    ? contactSocialUrl
    : "";

  const [selectedContact, setSelectedContact] = useState(null);
  const [contacts, setContacts] = useState([]);

  useEffect(() => {
    let active = true;

    fetchContacts()
      .then((data) => {
        if (!Array.isArray(data)) throw new Error("Invalid contact response!");
        if (active) setContacts(data);
      })
      .catch((error) => {
        if (active) {
          setLoadError(
            error instanceof Error
              ? error.message
              : "Unable to load contact details",
          );
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const closeProfile = () => setProfileInfo(null);

  const handleExpandButton = () => {};

  return (
    <div
      className="contact-profile-backdrop"
      onClick={closeProfile}
      role="presentation"
    >
      <section
        className="contact-profile-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="contact-profile-title"
        onClick={(event) => event.stopPropagation()}
      >
        <header className="contact-profile-header">
          <div>
            <p className="contact-profile-eyebrow">CONTACT</p>
            <h2 id="contact-profile-title">Profile details</h2>
          </div>
          <div className="flex gap-3">
            <button
              className="contact-profile-close"
              type="button"
              aria-label="Open contact profile page"
              onClick={handleExpandButton}
            >
              <Expand size={19} aria-hidden="true" />
            </button>
            <button
              className="contact-profile-close"
              type="button"
              aria-label="Close profile"
              onClick={closeProfile}
            >
              <X size={19} aria-hidden="true" />
            </button>
          </div>
        </header>

        <div className="contact-profile-content">
          <section
            className="contact-profile-identity"
            aria-label="Contact identity"
          >
            <div className="contact-profile-avatar">
              {contactProfileImage ? (
                <img
                  src={contactProfileImage}
                  alt={`${displayName}'s profile`}
                />
              ) : (
                <>
                  <span aria-hidden="true">
                    {initials || <UserRound size={36} />}
                  </span>
                  <span
                    className="contact-profile-avatar-mark"
                    aria-hidden="true"
                  >
                    <UserRound size={15} />
                  </span>
                </>
              )}
            </div>
            <h3>{displayName}</h3>
            <p className="contact-profile-username">
              {username ? (
                <>
                  <AtSign size={14} aria-hidden="true" />
                  {username}
                </>
              ) : (
                "Username not provided"
              )}
            </p>
          </section>

          <section
            className="contact-profile-section"
            aria-labelledby="contact-info-title"
          >
            <div className="contact-profile-section-heading">
              <h3 id="contact-info-title">Contact information</h3>
              <span>Personal details</span>
            </div>
            <div className="contact-profile-details">
              <div className="contact-profile-detail">
                <span className="contact-profile-detail-icon is-phone">
                  <Phone size={17} aria-hidden="true" />
                </span>
                <div className="contact-profile-detail-copy">
                  <span className="contact-profile-detail-label">
                    Mobile number
                  </span>
                  {contactPhoneNumber ? (
                    <a href={`tel:${contactPhoneNumber}`}>
                      {contactPhoneNumber}
                    </a>
                  ) : (
                    <span className="contact-profile-unavailable">
                      Not shared
                    </span>
                  )}
                </div>
              </div>

              <div className="contact-profile-detail">
                <span className="contact-profile-detail-icon is-email">
                  <Mail size={17} aria-hidden="true" />
                </span>
                <div className="contact-profile-detail-copy">
                  <span className="contact-profile-detail-label">
                    Email address
                  </span>
                  {contactEmail ? (
                    <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
                  ) : (
                    <span className="contact-profile-unavailable">
                      Not provided
                    </span>
                  )}
                </div>
              </div>

              <div className="contact-profile-detail">
                <span className="contact-profile-detail-icon is-social">
                  <Link2 size={17} aria-hidden="true" />
                </span>
                <div className="contact-profile-detail-copy">
                  <span className="contact-profile-detail-label">
                    Social profile
                  </span>
                  {socialUrl ? (
                    <a
                      className="contact-profile-social-link"
                      href={socialUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Visit social account
                      <ExternalLink size={13} aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="contact-profile-unavailable">
                      No account linked
                    </span>
                  )}
                </div>
              </div>
            </div>
          </section>

          <section
            className="contact-profile-section"
            aria-labelledby="contact-media-title"
          >
            <div className="contact-profile-section-heading">
              <h3 id="contact-media-title">Media &amp; files</h3>
              <span>
                {mediaItems.length + fileItems.length} shared{" "}
                {mediaItems.length + fileItems.length === 1 ? "item" : "items"}
              </span>
            </div>

            {mediaItems.length + fileItems.length > 0 ? (
              <div className="contact-profile-shared-items">
                {mediaItems.map((item, index) => {
                  const url = getItemUrl(item);
                  const name = getItemName(item, `Image ${index + 1}`);

                  return (
                    <a
                      className="contact-profile-media-item"
                      href={url || undefined}
                      key={`${url || name}-${index}`}
                      target={url ? "_blank" : undefined}
                      rel={url ? "noreferrer" : undefined}
                      aria-label={url ? `Open ${name}` : name}
                    >
                      {url ? (
                        <img src={url} alt="" loading="lazy" />
                      ) : (
                        <Image size={20} aria-hidden="true" />
                      )}
                      <span>{name}</span>
                    </a>
                  );
                })}
                {fileItems.map((item, index) => {
                  const url = getItemUrl(item);
                  const name = getItemName(item, `File ${index + 1}`);

                  return (
                    <a
                      className="contact-profile-file-item"
                      href={url || undefined}
                      key={`${url || name}-${index}`}
                      target={url ? "_blank" : undefined}
                      rel={url ? "noreferrer" : undefined}
                    >
                      <span className="contact-profile-file-icon">
                        <FileText size={18} aria-hidden="true" />
                      </span>
                      <span className="contact-profile-file-name">{name}</span>
                      {url && <ExternalLink size={14} aria-hidden="true" />}
                    </a>
                  );
                })}
              </div>
            ) : (
              <div className="contact-profile-empty">
                <span className="contact-profile-empty-icon">
                  <Image size={19} aria-hidden="true" />
                </span>
                <div>
                  <strong>Nothing shared yet</strong>
                  <p>
                    Photos and files from your conversation will appear here.
                  </p>
                </div>
              </div>
            )}
          </section>
        </div>
        {/* {selectedContact && (
          <ContactPopupProfile
            contact={selectedContact}
            currentUserId={currentUserId}
            onClose={handleCloseContactProfile}
          />
        )} */}
      </section>
    </div>
  );
};

export default ContactProfile;
