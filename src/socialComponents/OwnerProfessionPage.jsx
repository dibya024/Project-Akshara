import {
  Award,
  BriefcaseBusiness,
  GraduationCap,
  MapPin,
} from "lucide-react";

import "../socialCSS/ownerProfessionPage.css";

const careerHistory = [
  {
    period: "Present",
    role: "Current position",
    organization: "Organization",
    description:
      "Add a concise summary of the owner's current responsibilities and professional focus.",
    current: true,
  },
  {
    period: "Previous",
    role: "Previous position",
    organization: "Organization",
    description:
      "Describe a previous role, its scope, and a meaningful contribution or result.",
  },
];

const expertiseAreas = [
  "Area of expertise",
  "Professional skill",
  "Industry knowledge",
  "Leadership or collaboration",
];

const OwnerProfessionPage = () => {
  return (
    <section
      className="owner-profession-page"
      aria-labelledby="owner-profession-title"
    >
      <header className="owner-profession-page__header">
        <div>
          <p className="owner-profession-page__eyebrow">Professional profile</p>
          <h1 id="owner-profession-title">Professional journey</h1>
          <p className="owner-profession-page__intro">
            A considered overview of the owner's experience, education, and
            areas of expertise.
          </p>
        </div>
        <div className="owner-profession-page__monogram" aria-hidden="true">
          OP
        </div>
      </header>

      <section
        className="owner-profession-page__profile"
        aria-labelledby="owner-profession-name"
      >
        <div className="owner-profession-page__profile-top">
          <div className="owner-profession-page__avatar" aria-hidden="true">
            ON
          </div>
          <div className="owner-profession-page__profile-copy">
            <p className="owner-profession-page__profile-label">
              Owner profile
            </p>
            <h2 id="owner-profession-name">[Owner's name]</h2>
            <p className="owner-profession-page__title">
              [Professional title] <span aria-hidden="true">·</span>{" "}
              [Organization]
            </p>
          </div>
        </div>

        <div className="owner-profession-page__profile-details">
          <p>
            <MapPin size={16} aria-hidden="true" />
            [Location or professional base]
          </p>
          <p className="owner-profession-page__bio">
            [Write a short introduction describing the owner's professional
            background, values, and the work they care about.]
          </p>
        </div>
      </section>

      <div className="owner-profession-page__content">
        <div className="owner-profession-page__main">
          <section
            className="owner-profession-page__card"
            aria-labelledby="owner-profession-experience-title"
          >
            <div className="owner-profession-page__section-heading">
              <span className="owner-profession-page__section-icon">
                <BriefcaseBusiness size={18} aria-hidden="true" />
              </span>
              <div>
                <p className="owner-profession-page__section-label">
                  Experience
                </p>
                <h2 id="owner-profession-experience-title">
                  Career history
                </h2>
              </div>
            </div>

            <ol className="owner-profession-page__timeline">
              {careerHistory.map((item) => (
                <li
                  className={`owner-profession-page__timeline-item${item.current ? " is-current" : ""}`}
                  key={item.role}
                >
                  <span
                    className="owner-profession-page__timeline-marker"
                    aria-hidden="true"
                  />
                  <article className="owner-profession-page__role">
                    <p className="owner-profession-page__period">
                      {item.period}
                    </p>
                    <h3>{item.role}</h3>
                    <p className="owner-profession-page__organization">
                      {item.organization}
                    </p>
                    <p className="owner-profession-page__description">
                      {item.description}
                    </p>
                  </article>
                </li>
              ))}
            </ol>
          </section>

          <section
            className="owner-profession-page__card"
            aria-labelledby="owner-profession-education-title"
          >
            <div className="owner-profession-page__section-heading">
              <span className="owner-profession-page__section-icon">
                <GraduationCap size={19} aria-hidden="true" />
              </span>
              <div>
                <p className="owner-profession-page__section-label">
                  Education & development
                </p>
                <h2 id="owner-profession-education-title">
                  Qualifications
                </h2>
              </div>
            </div>
            <article className="owner-profession-page__qualification">
              <div>
                <h3>[Degree, certification, or qualification]</h3>
                <p>[Institution or learning provider]</p>
              </div>
              <span>[Year]</span>
            </article>
          </section>
        </div>

        <aside className="owner-profession-page__sidebar">
          <section
            className="owner-profession-page__card"
            aria-labelledby="owner-profession-expertise-title"
          >
            <div className="owner-profession-page__section-heading">
              <span className="owner-profession-page__section-icon">
                <Award size={18} aria-hidden="true" />
              </span>
              <div>
                <p className="owner-profession-page__section-label">
                  Capabilities
                </p>
                <h2 id="owner-profession-expertise-title">
                  Areas of expertise
                </h2>
              </div>
            </div>
            <ul className="owner-profession-page__expertise">
              {expertiseAreas.map((area) => (
                <li key={area}>{area}</li>
              ))}
            </ul>
          </section>

          <section className="owner-profession-page__statement">
            <p className="owner-profession-page__section-label">
              Professional outlook
            </p>
            <blockquote>
              [Add a short statement about the owner's approach to their
              profession or the principles that guide their work.]
            </blockquote>
          </section>
        </aside>
      </div>
    </section>
  );
};

export default OwnerProfessionPage;
