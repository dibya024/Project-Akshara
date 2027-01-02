import { useState, useEffect } from "react";
import {
  ArrowUpRight,
  Check,
  Mail,
  Phone,
  Search,
  X,
} from "lucide-react";

import { fetchContacts } from "../api/contacts";
import DetailedContactProfile from "./DetailedContactProfile";
import "../CSS/privateCSS/allContacts.css";

const AllContacts = ({ currentUserId, onOpenChat }) => {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [search, setSearch] = useState("");
  const [selectedContact, setSelectedContact] = useState(null);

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
              : "Unable to load contact details.",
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

  const query = search.trim().toLowerCase();
  const filteredContacts = contacts.filter((contact) =>
    [contact.name, contact.email, contact.phoneNumber].some((value) =>
      String(value ?? "").toLowerCase().includes(query),
    ),
  );
  const sortedContacts = [...filteredContacts].sort((first, second) =>
    String(first.name ?? "").localeCompare(
      String(second.name ?? ""),
      undefined,
      { sensitivity: "base" },
    ),
  );

  return (
    <section className="all-contacts-page" aria-labelledby="all-contacts-title">
      <header className="all-contacts-header">
        <div>
          <p className="all-contacts-eyebrow">YOUR NETWORK</p>
          <h1 id="all-contacts-title">Contacts</h1>
          <p className="all-contacts-description">
            Browse your people and open a profile for more details.
          </p>
        </div>
        <span className="all-contacts-count" aria-live="polite">
          {contacts.length} {contacts.length === 1 ? "contact" : "contacts"}
        </span>
      </header>

      <div className="all-contacts-toolbar">
        <div className="all-contacts-search">
          <label
            className="all-contacts-visually-hidden"
            htmlFor="all-contacts-search-input"
          >
            Search contacts
          </label>
          <Search size={18} aria-hidden="true" />
          <input
            id="all-contacts-search-input"
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search by name, email, or phone"
          />
          {search && (
            <button
              className="all-contacts-clear"
              type="button"
              aria-label="Clear search"
              onClick={() => setSearch("")}
            >
              <X size={16} aria-hidden="true" />
            </button>
          )}
        </div>
        <span className="all-contacts-results" aria-live="polite">
          {query
            ? `${filteredContacts.length} matching ${
                filteredContacts.length === 1 ? "contact" : "contacts"
              }`
            : "Sorted by name"}
        </span>
      </div>

      {loading ? (
        <div className="all-contacts-state" role="status">
          <span className="all-contacts-state-mark" aria-hidden="true">
            <Search size={20} />
          </span>
          <strong>Loading contacts</strong>
          <span>Your network will appear here shortly.</span>
        </div>
      ) : loadError ? (
        <div className="all-contacts-state is-error" role="alert">
          <strong>Contacts couldn’t be loaded</strong>
          <span>{loadError}</span>
        </div>
      ) : sortedContacts.length > 0 ? (
        <div className="all-contacts-grid">
          {sortedContacts.map((contact) => {
            const name = String(contact.name ?? "Contact");

            return (
              <button
                className="all-contact-card"
                key={contact.id}
                type="button"
                onClick={() => setSelectedContact(contact)}
                aria-label={`View ${name}'s profile`}
              >
                <span
                  className={`all-contact-avatar${
                    contact.verified ? " is-verified" : ""
                  }`}
                  aria-hidden="true"
                >
                  {name.trim().charAt(0).toUpperCase() || "?"}
                </span>
                <span className="all-contact-identity">
                  <span className="all-contact-name">
                    <strong title={name}>{name}</strong>
                    {contact.verified && (
                      <span
                        className="all-contact-verified-mark"
                        title="Verified account"
                        aria-label="Verified account"
                      >
                        <Check size={12} aria-hidden="true" />
                      </span>
                    )}
                  </span>
                  <span
                    className={`all-contact-status${
                      contact.verified ? " is-verified" : ""
                    }`}
                  >
                    {contact.verified ? "Verified account" : "Not verified"}
                  </span>
                  {(contact.email || contact.phoneNumber) && (
                    <span className="all-contact-channels">
                      {contact.email && (
                        <span className="all-contact-channel">
                          <Mail size={14} aria-hidden="true" />
                          <span>{contact.email}</span>
                        </span>
                      )}
                      {contact.phoneNumber && (
                        <span className="all-contact-channel">
                          <Phone size={14} aria-hidden="true" />
                          <span>{contact.phoneNumber}</span>
                        </span>
                      )}
                    </span>
                  )}
                </span>
                <ArrowUpRight
                  className="all-contact-open-icon"
                  size={17}
                  aria-hidden="true"
                />
              </button>
            );
          })}
        </div>
      ) : (
        <div className="all-contacts-state">
          <span className="all-contacts-state-mark" aria-hidden="true">
            <Search size={20} />
          </span>
          <strong>
            {query ? "No matching contacts" : "Your contact list is empty"}
          </strong>
          <span>
            {query
              ? "Try another name, email, or phone number."
              : "Contacts you add will appear here."}
          </span>
        </div>
      )}

      {selectedContact && (
        <DetailedContactProfile
          contact={selectedContact}
          currentUserId={currentUserId}
          onOpenChat={onOpenChat}
          onClose={() => setSelectedContact(null)}
        />
      )}
    </section>
  );
};

export default AllContacts;
