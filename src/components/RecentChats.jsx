import { useState } from "react";

import { UserRound, X } from "lucide-react";
import { chatContacts } from "./chatContacts";

import "../CSS/recentChats.css";

const RecentChats = ({
  currentUser,
  detailedChat,
  setDetailedChat,
  mediaMode,
  setMediaMode,
}) => {
  const [profileInfo, setProfileInfo] = useState(null);
  const contacts = chatContacts.filter(({ label }) => label !== currentUser);

  // const recentChats = ["Dibya", "Pradeep"].filter(
  //   (name) => name !== currentUser,
  // );

  const handleDetailChat = (name) => {
    if (!mediaMode) {
      setMediaMode(true);
    }
    setDetailedChat(name);
  };

  const handleAvatarInfo = (name) => {
    setProfileInfo(name);
  };

  return (
    <section className="recent-chats" aria-label="Recent chats">
      <ul className="recent-chats-list">
        {contacts.map(({ label }) => (
          <li
            className={`recent-chat ${detailedChat === label ? "active" : ""}`}
            key={label}
          >
            <button
              className="recent-chat-open"
              type="button"
              onClick={() => handleDetailChat(label)}
              aria-pressed={detailedChat === label}
            >
              <span className="recent-chat-name">{label}</span>
            </button>
            <button
              className="recent-chat-avatar"
              type="button"
              aria-label={`View ${label}'s profile`}
              onClick={() => handleAvatarInfo(label)}
            >
              <UserRound size={20} aria-hidden="true" />
            </button>
          </li>
        ))}
      </ul>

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
