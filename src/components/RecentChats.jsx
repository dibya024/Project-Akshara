import { useState, useEffect } from "react";

import { UserRound, UserPlus, X } from "lucide-react";

import { fetchContacts, addContactByEmail } from "../api/contacts";
import { fetchUnreadCounts } from "../api/conversations";

import "../CSS/privateCSS/recentChats.css";

const RecentChats = ({
  loginUser,
  detailedChat,
  setDetailedChat,
  mediaMode,
  setMediaMode,
}) => {
  const [profileInfo, setProfileInfo] = useState(null);
  const [contacts, setContacts] = useState([]);
  const [email, setEmail] = useState("");
  const [isAdding, setIsAdding] = useState(false);
  const [error, setError] = useState("");

  const [unreadCounts, setUnreadCounts] = useState({});

  const handleDetailChat = (contact) => {
    if (!mediaMode) {
      setMediaMode(true);
    }
    setDetailedChat(contact);
  };

  const handleAvatarInfo = (name) => {
    setProfileInfo(name);
  };

  const handleAddContact = async (event) => {
    event.preventDefault();
    setError("");
    setIsAdding(true);

    try {
      const contact = await addContactByEmail(email);
      setContacts((current) => [contact, ...current]);
      setEmail("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not add contact.");
    } finally {
      setIsAdding(false);
    }
  };

  useEffect(() => {
    let active = true;

    fetchContacts()
      .then((items) => {
        if (active) setContacts(items);
      })
      .catch((err) => {
        if (active)
          setError(
            err instanceof Error ? err.message : "Could not load contacts.",
          );
      });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    let active = true;
    let reqInProgress = false;

    const loadUnreadCounts = async () => {
      if (reqInProgress) return;
      reqInProgress = true;

      try {
        const rows = await fetchUnreadCounts();
        if (!active) return;

        const counts = {};
        for (const row of rows) {
          counts[row.contactId] = row.unreadCount;
        }
        setUnreadCounts(counts);
      } catch (error) {
        if (active) {
          setError(
            error instanceof Error
              ? error.message
              : "Unable to load unread message counts.",
          );
        }
      } finally {
        reqInProgress = false;
      }
    };
    loadUnreadCounts();
    const intervalId = window.setInterval(loadUnreadCounts, 2_000);

    return () => {
      active = false;
      window.clearInterval(intervalId);
    };
  }, []);

  return (
    <section className="recent-chats" aria-label="Recent chats">
      <div className="recent-chats-heading">
        <div>
          <h2>Contacts</h2>
        </div>
        <span
          className="recent-chats-count"
          aria-label={`${contacts.length} contacts`}
        >
          {contacts.length}
        </span>
      </div>
      <form className="recent-chats-add" onSubmit={handleAddContact}>
        <label className="recent-chats-add-label" htmlFor="add-contact-email">
          Add someone
        </label>
        <div className="recent-chats-add-controls">
          <input
            id="add-contact-email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="Email address"
            required
          />
          <button type="submit" disabled={isAdding} aria-label="Add contact">
            <UserPlus size={17} aria-hidden="true" />
          </button>
        </div>
      </form>
      <ul className="recent-chats-list">
        {contacts.map((contact) => (
          <li
            className={`recent-chat ${detailedChat?.id === contact.id ? "active" : ""}`}
            key={contact.id}
          >
            <button
              className="recent-chat-open"
              type="button"
              onClick={() => handleDetailChat(contact)}
              aria-pressed={detailedChat?.id === contact.id}
            >
              <span className="recent-chat-name">{contact.name}</span>
            </button>
            {unreadCounts[contact.id] > 0 &&
              detailedChat?.id !== contact.id && (
                <span
                  className="recent-chat-unread-badge"
                  title={`${unreadCounts[contact.id]} unread messages`}
                >
                  {unreadCounts[contact.id] > 99
                    ? "99+"
                    : unreadCounts[contact.id]}
                </span>
              )}
            <button
              className="recent-chat-avatar"
              type="button"
              aria-label={`View ${contact.name}'s profile`}
              onClick={() => handleAvatarInfo(contact.name)}
            >
              <UserRound size={20} aria-hidden="true" />
            </button>
          </li>
        ))}
      </ul>

      {contacts.length === 0 && !error && (
        <div className="recent-chats-empty">
          <span aria-hidden="true">
            <UserRound size={20} />
          </span>
          <strong>Your conversations start here</strong>
          <p>Add a contact by email to start connecting.</p>
        </div>
      )}

      {error && <p role="alert">{error}</p>}

      {profileInfo && (
        <div
          className="profile-popup-backdrop"
          onClick={() => setProfileInfo(null)}
        >
          <section
            className="profile-popup"
            role="dialog"
            aria-modal="true"
            aria-labelledby="profile-popup-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="profile-popup-header">
              <h2 className="profile-popup-title">{profileInfo}</h2>
              <button
                className="profile-popup-close"
                type="button"
                aria-label="Close Profile"
                onClick={() => setProfileInfo(null)}
              >
                <X size={20}></X>
              </button>
            </div>
            <UserRound size={65} aria-hidden="true" className="mt-10" />
            <div className="profile-contact-details">
              <span className="phone-number cursor-pointer hover:underline hover:text-cyan-500">
                1234567890
              </span>
              <span className="email_id cursor-pointer hover:underline hover:text-purple-400">
                abc@email.xyz
              </span>
            </div>
          </section>
        </div>
      )}
    </section>
  );
};

export default RecentChats;
