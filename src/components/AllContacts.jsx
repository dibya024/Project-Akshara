import { useState } from "react";
import {
  Check,
  Mail,
  Phone,
  Search,
  TriangleAlert,
  UserRound,
} from "lucide-react";

import ContactPopupProfile from "./ContactPopupProfile";
import "../CSS/privateCSS/allContacts.css";

const previewContacts = [
  {
    id: "olivia-chen",
    name: "Olivia Chen",
    verified: true,
    channels: [
      { type: "email", value: "olivia.chen@example.com" },
      { type: "phone", value: "+91 90000 00001" },
    ],
  },
  {
    id: "arjun-patel",
    name: "Arjun Patel",
    verified: false,
    channels: [{ type: "email", value: "arjun.patel@example.com" }],
  },
  {
    id: "maya-singh",
    name: "Maya Singh",
    verified: true,
    channels: [{ type: "phone", value: "+91 90000 00002" }],
  },
  {
    id: "noah-williams",
    name: "Noah Williams",
    verified: false,
    channels: [
      { type: "email", value: "noah.williams@example.com" },
      { type: "phone", value: "+91 90000 00003" },
    ],
  },
  {
    id: "priya-nair",
    name: "Priya Nair",
    verified: true,
    channels: [{ type: "email", value: "priya.nair@example.com" }],
  },
  {
    id: "ethan-brooks",
    name: "Ethan Brooks",
    verified: true,
    channels: [{ type: "phone", value: "+91 90000 00004" }],
  },
];

const contactChannelTypes = ["email", "phone"];

const AllContacts = ({ currentUserId }) => {
  const [search, setSearch] = useState("");
  const [selectedContact, setSelectedContact] = useState(null);
  const query = search.trim().toLowerCase();

  const filteredContacts = previewContacts.filter(({ name, channels }) => {
    const matchesName = name.toLowerCase().includes(query);
    const matchesChannel = contactChannelTypes.some((type) => {
      const channel = channels.find((item) => item.type === type);
      return (channel?.value ?? "Not available").toLowerCase().includes(query);
    });

    return matchesName || matchesChannel;
  });

  const handleContactProfile = (contact) => {
    setSelectedContact(contact);
  };

  const handleCloseContactProfile = () => {
    setSelectedContact(null);
  };

  return (
    <section className="all-contacts-page" aria-labelledby="all-contacts-title">
      <header className="all-contacts-header">
        <div>
          <p className="all-contacts-eyebrow">YOUR NETWORK</p>
          <h1 id="all-contacts-title">All Contacts</h1>
        </div>
        <span className="all-contacts-count">
          {filteredContacts.length}{" "}
          {filteredContacts.length === 1 ? "contact" : "contacts"}
        </span>
      </header>

      <label className="all-contacts-search">
        <Search size={18} aria-hidden="true" />
        <span className="all-contacts-visually-hidden">Search contacts</span>
        <input
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search by name, email, or phone"
        />
      </label>

      {filteredContacts.length > 0 ? (
        <div className="all-contacts-grid">
          {filteredContacts.map((contact) => {
            const VerificationIcon = contact.verified ? Check : TriangleAlert;
            const verificationLabel = contact.verified
              ? "Verified account"
              : "Unverified account";

            return (
              <button
                className="all-contact-card"
                key={contact.id}
                type="button"
                onClick={() => handleContactProfile(contact)}
              >
                <div className="all-contact-card-top">
                  <span className="all-contact-avatar" aria-hidden="true">
                    <UserRound size={25} />
                  </span>
                </div>

                <div className="all-contact-identity">
                  <div className="all-contact-name">
                    <h2>{contact.name}</h2>
                    <span
                      className={`all-contact-verification${contact.verified ? " is-verified" : " is-unverified"}`}
                      title={verificationLabel}
                      aria-label={verificationLabel}
                    >
                      <VerificationIcon
                        size={contact.verified ? 13 : 19}
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                  <p>{verificationLabel}</p>
                </div>

                <div className="all-contact-channels">
                  {contactChannelTypes.map((type) => {
                    const channel = contact.channels.find(
                      (item) => item.type === type,
                    );
                    const ChannelIcon = type === "email" ? Mail : Phone;

                    return (
                      <div
                        className={`all-contact-channel${channel ? "" : " is-unavailable"}`}
                        key={type}
                      >
                        <ChannelIcon size={16} aria-hidden="true" />
                        <span>{channel?.value ?? "Not available"}</span>
                      </div>
                    );
                  })}
                </div>
              </button>
            );
          })}
        </div>
      ) : (
        <div className="all-contacts-empty" role="status">
          <Search size={24} aria-hidden="true" />
          <strong>No matching contacts</strong>
          <span>Try a different name, email, or phone number.</span>
        </div>
      )}

      {selectedContact && (
        <ContactPopupProfile
          contact={selectedContact}
          currentUserId={currentUserId}
          onClose={handleCloseContactProfile}
        />
      )}
    </section>
  );
};

export default AllContacts;
