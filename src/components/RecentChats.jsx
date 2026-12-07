import { useState, useEffect } from "react";

import { UserRound, X } from "lucide-react";

import { fetchContacts, addContactByEmail } from "../api/contacts";

import "../CSS/recentChats.css";

const RecentChats = ({
  currentUser,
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

  return (
    <section className="recent-chats" aria-label="Recent chats">
      <form onSubmit={handleAddContact}>
        <input
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="Add contacts by email"
          required
        />
        <button type="submit" disabled={isAdding}>
          Add
        </button>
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
