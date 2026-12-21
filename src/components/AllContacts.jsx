import { useState, useEffect } from "react";
import {
  Check,
  Mail,
  Phone,
  Search,
  TriangleAlert,
  UserRound,
} from "lucide-react";

import { fetchContacts } from "../api/contacts";

import DetailedContactProfile from "./DetailedContactProfile";
import "../CSS/privateCSS/allContacts.css";

const AllContacts = ({ currentUserId, onOpenChat }) => {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");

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

  const [search, setSearch] = useState("");
  const [selectedContact, setSelectedContact] = useState(null);
  const query = search.trim().toLowerCase();

  const filteredContacts = contacts.filter((contact) =>
    [contact.name, contact.email, contact.phoneNumber].some((value) =>
      String(value ?? "")
        .toLowerCase()
        .includes(query),
    ),
  );
  const sortedContacts = [...filteredContacts].sort((first, second) =>
    String(first.name ?? "").localeCompare(
      String(second.name ?? ""),
      undefined,
      {
        sensitivity: "base",
      },
    ),
  );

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

      {loading ? (
        <div className="all-contacts-empty" role="status">
          Loading contacts...
        </div>
      ) : loadError ? (
        <div className="all-contacts-empty" role="alert">
          {loadError}
        </div>
      ) : filteredContacts.length > 0 ? (
        <div className="all-contacts-grid">
          {sortedContacts.map((contact) => {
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

                {(contact.email || contact.phoneNumber) && (
                  <div className="all-contact-channels">
                    {contact.email && (
                      <div className="all-contact-channel">
                        <Mail size={16} aria-hidden="true" />
                        <span>{contact.email}</span>
                      </div>
                    )}
                    {contact.phoneNumber && (
                      <div className="all-contact-channel">
                        <Phone size={16} aria-hidden="true" />
                        <span>{contact.phoneNumber}</span>
                      </div>
                    )}
                  </div>
                )}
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
        <DetailedContactProfile
          contact={selectedContact}
          currentUserId={currentUserId}
          onOpenChat={onOpenChat}
          onClose={handleCloseContactProfile}
        />
      )}
    </section>
  );
};

export default AllContacts;
