import {
  CalendarDays,
  Mail,
  MapPin,
  Phone,
  UserRound,
  ShieldCheck,
  BadgeCheck,
} from "lucide-react";
import { useState } from "react";

import { updateProfileFields } from "../api/auth";

import "../CSS/privateCSS/privateProfilePage.css";

const PrivateProfilePage = ({ onDeleteAccount, onLogout, loginUser }) => {
  const [editingField, setEditingField] = useState(null);
  const [inputVal, setInputVal] = useState("");

  const [isSaving, setIsSaving] = useState(false);
  const [saveError, setSaveError] = useState("");
  const [savedValues, setSavedValues] = useState({
    phoneNumber: loginUser?.phoneNumber ?? "",
    location: loginUser?.location ?? "",
    proofId: loginUser?.hasProofId ? "Submitted" : "",
  });

  const profileDetails = [
    {
      label: "Email address",
      field: "email",
      value: loginUser?.email ?? "",
      editable: false,
      Icon: Mail,
    },
    {
      label: "Phone number",
      field: "phoneNumber",
      value: savedValues.phoneNumber,
      editable: true,
      Icon: Phone,
    },
    {
      label: "Profile Proof Id",
      field: "proofId",
      value: savedValues.proofId,
      editable: true,
      Icon: BadgeCheck,
    },
    {
      label: "Location",
      field: "location",
      value: savedValues.location,
      editable: true,
      Icon: MapPin,
    },
    {
      label: "Member subscription",
      field: "memberSubs",
      value: "Managed by Akshara",
      editable: false,
      Icon: CalendarDays,
    },
  ];

  const handleAddValueBtn = (field) => {
    setEditingField(field);
    setInputVal("");
    setSaveError("");
  };

  const handleProfileValueSubmit = async (event) => {
    event.preventDefault();

    const allowedFields = ["phoneNumber", "proofId", "location"];
    const value = inputVal.trim();

    if (!editingField || !allowedFields.includes(editingField)) {
      setSaveError("No field updated!");
      return;
    }
    if (!value) {
      setSaveError("Enter a valid value to continue!");
      return;
    }

    setIsSaving(true);
    setSaveError("");

    try {
      const updatedUser = await updateProfileFields({
        field: editingField,
        value,
      });
      setSavedValues({
        phoneNumber: updatedUser.phoneNumber ?? "",
        location: updatedUser.location ?? "",
        proofId: updatedUser.hasProofId ? "Submitted" : "",
      });
      setInputVal("");
      setEditingField(null);
    } catch (error) {
      setSaveError(
        error instanceof Error ? error.message : "Unable to save profile!",
      );
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <main className="my-profile-page">
      <header className="my-profile-header">
        <div>
          <p className="my-profile-eyebrow">ACCOUNT OVERVIEW</p>
          <h1 className="my-profile-title">My Profile</h1>
          <p className="my-profile-description">
            Manage your identity and personal information.
          </p>
        </div>
      </header>

      <section className="my-profile-card my-profile-identity-card">
        <div className="my-profile-identity">
          <div className="my-profile-avatar">
            <UserRound size={38} strokeWidth={1.6} />
          </div>

          <div className="my-profile-identity-copy">
            <div className="my-profile-name-row">
              <h2 className="my-profile-name">
                {loginUser?.name ?? "Your Name"}
              </h2>
              <span className="my-profile-member-badge">
                <ShieldCheck size={13} />
                Member
              </span>
            </div>

            <p className="my-profile-username">
              @{loginUser?.name ?? "member"}
            </p>

            <p className="my-profile-bio">
              Add a short introduction to let people know a little about you.
            </p>
          </div>
        </div>

        <div className="my-profile-identity-decoration">
          <span>AKSHARA</span>
          <span className="my-profile-decoration-dot" />
        </div>
      </section>

      <div className="my-profile-grid">
        <section className="my-profile-card my-profile-details-card">
          <div className="my-profile-section-header">
            <div>
              <p className="my-profile-section-eyebrow">PERSONAL INFORMATION</p>
              <h2 className="my-profile-section-title">Profile details</h2>
            </div>
          </div>

          <div className="my-profile-details">
            {saveError && (
              <p role="alert" className="my-profile-error">
                {saveError}
              </p>
            )}

            {profileDetails.map(({ label, field, value, editable, Icon }) => (
              <div
                key={label}
                className="my-profile-detail flex justify-between"
              >
                <div className="my-profile-detail">
                  <div className="my-profile-detail-icon">
                    <Icon size={19} strokeWidth={1.7} />
                  </div>

                  <div className="my-profile-detail-copy">
                    <p className="my-profile-detail-label">{label}</p>
                    {editingField === field ? (
                      <form onSubmit={handleProfileValueSubmit}>
                        <input
                          value={inputVal}
                          onChange={(event) => setInputVal(event.target.value)}
                          type={field === "phoneNumber" ? "tel" : "text"}
                          autoComplete="off"
                          required
                        />
                        <button type="submit" disabled={isSaving}>
                          {isSaving ? "Saving..." : "Save"}
                        </button>
                        <button
                          type="button"
                          disabled={isSaving}
                          onClick={() => {
                            setEditingField(null);
                            setInputVal("");
                            setSaveError("");
                          }}
                        >
                          Cancel
                        </button>
                      </form>
                    ) : value ? (
                      <p className="my-profile-detail-value">{value}</p>
                    ) : editable ? (
                      <button
                        type="button"
                        className="my-profile-detail-value-btn"
                        onClick={() => handleAddValueBtn(field)}
                      >
                        Click to add
                      </button>
                    ) : (
                      <p className="my-profile-detail-value">{value}</p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <aside className="my-profile-card my-profile-status-card">
          <div className="my-profile-status-top">
            <div className="my-profile-status-icon">
              <ShieldCheck size={21} />
            </div>

            <span className="my-profile-status-indicator">Active</span>
          </div>

          <p className="my-profile-section-eyebrow">ACCOUNT STATUS</p>

          <h2 className="my-profile-section-title">You're all set.</h2>

          <p className="my-profile-status-description">
            Your Akshara account is active. Complete your profile information to
            help other members recognize and connect with you.
          </p>

          <div className="my-profile-status-divider" />

          <div className="my-profile-status-footer">
            <span className="my-profile-status-dot" />
            <span>Your account is currently active</span>
          </div>

          <div className="my-profile-actions">
            <button
              className="my-profile-action my-profile-action--logout"
              type="button"
              onClick={onLogout}
            >
              Log Out
            </button>
            <button
              className="my-profile-action my-profile-action--delete"
              type="button"
              onClick={onDeleteAccount}
            >
              Delete My Account
            </button>
          </div>
        </aside>
      </div>
    </main>
  );
};

export default PrivateProfilePage;
