import { useState } from "react";
import {
  BookOpen,
  BriefcaseBusiness,
  Clock3,
  Heart,
  MessageCircle,
  PenLine,
  Send,
  Tag,
} from "lucide-react";

import { chatContacts } from "../components/chatContacts";
import "../socialCSS/ownerPersonalPage.css";

const postTypes = [
  {
    id: "blog",
    label: "Blog",
    icon: BookOpen,
    titlePlaceholder: "Give your blog a title",
    contentPlaceholder: "Share an idea, reflection, or point of view...",
  },
  {
    id: "story",
    label: "Story",
    icon: Heart,
    titlePlaceholder: "Give your story a title",
    contentPlaceholder: "Tell your story in your own words...",
  },
  {
    id: "experience",
    label: "Experience",
    icon: BriefcaseBusiness,
    titlePlaceholder: "Name the experience",
    contentPlaceholder:
      "What happened, what did you learn, and what would you share with others?",
  },
];

const OwnerPersonalPage = ({ currentUser }) => {
  const [postType, setPostType] = useState("blog");
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [selectedFriends, setSelectedFriends] = useState([]);
  const [posts, setPosts] = useState([]);

  const activeType = postTypes.find((type) => type.id === postType) ?? postTypes[0];
  const friends = chatContacts.filter(({ label }) => label !== currentUser);
  const canPublish = title.trim().length > 0 && content.trim().length > 0;

  const toggleFriend = (friend) => {
    setSelectedFriends((selected) =>
      selected.includes(friend)
        ? selected.filter((name) => name !== friend)
        : [...selected, friend],
    );
  };

  const handlePublish = (event) => {
    event.preventDefault();
    if (!canPublish) return;

    setPosts((currentPosts) => [
      {
        id: `${Date.now()}-${currentPosts.length}`,
        type: postType,
        title: title.trim(),
        content: content.trim(),
        friends: selectedFriends,
      },
      ...currentPosts,
    ]);
    setTitle("");
    setContent("");
    setSelectedFriends([]);
  };

  return (
    <div className="owner-personal-page">
      <header className="owner-personal-page__hero">
        <div className="owner-personal-page__hero-mark" aria-hidden="true">
          A
        </div>
        <p className="owner-personal-page__eyebrow">
          <PenLine size={15} aria-hidden="true" />
          Personal journal
        </p>
        <h1>Your stories deserve a place.</h1>
        <p className="owner-personal-page__hero-description">
          Share a thoughtful reflection, a meaningful experience, or an idea
          worth passing on.
        </p>
      </header>

      <section
        className="owner-personal-page__composer"
        aria-labelledby="owner-personal-compose-title"
      >
        <div className="owner-personal-page__owner">
          <div className="owner-personal-page__avatar" aria-hidden="true">
            A
          </div>
          <div>
            <p className="owner-personal-page__owner-name">Community Owner</p>
            <p className="owner-personal-page__owner-caption">
              A space for your words and experiences
            </p>
          </div>
        </div>

        <h2
          className="owner-personal-page__compose-heading"
          id="owner-personal-compose-title"
        >
          What would you like to share?
        </h2>

        <div
          className="owner-personal-page__type-picker"
          role="group"
          aria-label="Choose what to write"
        >
          {postTypes.map(({ id, label, icon: Icon }) => (
            <button
              className={`owner-personal-page__type-button${postType === id ? " is-active" : ""}`}
              key={id}
              type="button"
              aria-pressed={postType === id}
              onClick={() => setPostType(id)}
            >
              <Icon size={16} aria-hidden="true" />
              {label}
            </button>
          ))}
        </div>

        <form
          className="owner-personal-page__form"
          onSubmit={handlePublish}
          aria-label={`Write a ${activeType.label.toLowerCase()}`}
        >
          <label htmlFor="owner-personal-title">Title</label>
          <input
            id="owner-personal-title"
            className="owner-personal-page__title-input"
            type="text"
            maxLength={100}
            placeholder={activeType.titlePlaceholder}
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            required
          />

          <label htmlFor="owner-personal-content">Your writing</label>
          <textarea
            id="owner-personal-content"
            className="owner-personal-page__content-input"
            maxLength={2000}
            placeholder={activeType.contentPlaceholder}
            value={content}
            onChange={(event) => setContent(event.target.value)}
            required
            rows={7}
          />
          <div className="owner-personal-page__writing-meta">
            <span>{content.length}/2000 characters</span>
            <span>Your writing will appear in the journal below.</span>
          </div>

          <div className="owner-personal-page__tag-section">
            <div className="owner-personal-page__tag-heading">
              <span>
                <Tag size={15} aria-hidden="true" />
                Tag friends
              </span>
              <span className="owner-personal-page__optional">Optional</span>
            </div>
            <div
              className="owner-personal-page__friend-list"
              role="group"
              aria-label="Choose friends to tag"
            >
              {friends.map(({ label }) => {
                const isSelected = selectedFriends.includes(label);

                return (
                  <button
                    className={`owner-personal-page__friend${isSelected ? " is-selected" : ""}`}
                    key={label}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => toggleFriend(label)}
                  >
                    <span
                      className="owner-personal-page__friend-initial"
                      aria-hidden="true"
                    >
                      {label.charAt(0).toUpperCase()}
                    </span>
                    {label}
                  </button>
                );
              })}
            </div>
            {selectedFriends.length > 0 && (
              <p className="owner-personal-page__tag-summary" aria-live="polite">
                Tagged: {selectedFriends.map((friend) => `@${friend}`).join(", ")}
              </p>
            )}
          </div>

          <div className="owner-personal-page__form-footer">
            <p>
              <span className="owner-personal-page__status-dot" />
              Shared with the community
            </p>
            <button
              className="owner-personal-page__publish"
              type="submit"
              disabled={!canPublish}
            >
              <Send size={16} aria-hidden="true" />
              Publish {activeType.label.toLowerCase()}
            </button>
          </div>
        </form>
      </section>

      <section
        className="owner-personal-page__journal"
        aria-labelledby="owner-personal-journal-title"
      >
        <div className="owner-personal-page__journal-heading">
          <div>
            <p className="owner-personal-page__section-label">Your writing</p>
            <h2 id="owner-personal-journal-title">Personal journal</h2>
          </div>
          <span className="owner-personal-page__entry-count">
            {posts.length} {posts.length === 1 ? "entry" : "entries"}
          </span>
        </div>

        {posts.length === 0 ? (
          <div className="owner-personal-page__empty-state">
            <span className="owner-personal-page__empty-icon">
              <BookOpen size={22} aria-hidden="true" />
            </span>
            <h3>Your first entry starts here.</h3>
            <p>
              Publish a blog, story, or experience and it will appear in this
              journal.
            </p>
          </div>
        ) : (
          <div className="owner-personal-page__entries">
            {posts.map((post) => {
              const label =
                postTypes.find((type) => type.id === post.type)?.label ??
                "Journal entry";

              return (
                <article
                  className="owner-personal-page__entry"
                  key={post.id}
                >
                  <div className="owner-personal-page__entry-meta">
                    <span className="owner-personal-page__entry-type">
                      {label}
                    </span>
                    <span className="owner-personal-page__entry-time">
                      <Clock3 size={14} aria-hidden="true" />
                      Just now
                    </span>
                  </div>
                  <h3>{post.title}</h3>
                  <p className="owner-personal-page__entry-content">
                    {post.content}
                  </p>
                  {post.friends.length > 0 && (
                    <p className="owner-personal-page__entry-tags">
                      {post.friends.map((friend) => `@${friend}`).join(", ")}
                    </p>
                  )}
                  <div className="owner-personal-page__entry-footer">
                    <MessageCircle size={15} aria-hidden="true" />
                    <span>Shared with the community</span>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};

export default OwnerPersonalPage;
