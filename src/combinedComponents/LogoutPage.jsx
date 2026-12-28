import { useState } from "react";

import {
  ArrowDownRight,
  ArrowRight,
  LockKeyhole,
  UsersRound,
} from "lucide-react";

import LoginPage from "../Authentication/LoginPage";
import SignUpPage from "../Authentication/SignUpPage";

import "../CSS/commonCSS/logoutPage.css";

const LogoutPage = ({
  mediaMode,
  setMediaMode,
  setShowLogoutPage,
  onLogin,
  onSignUp,
  onHelp,
  onContact,
}) => {
  const [openLogInPage, setOpenLogInPage] = useState(false);
  const [openSignUpPage, setOpenSignUpPage] = useState(false);
  const [loginMessage, setLoginMessage] = useState("");

  const handlePointerMove = (event) => {
    const page = event.currentTarget;
    const bounds = page.getBoundingClientRect();

    page.style.setProperty(
      "--logout-cursor-x",
      `${event.clientX - bounds.left}px`,
    );
    page.style.setProperty(
      "--logout-cursor-y",
      `${event.clientY - bounds.top}px`,
    );
    page.classList.add("logout-page--cursor-active");
  };

  const handlePointerLeave = (event) => {
    event.currentTarget.classList.remove("logout-page--cursor-active");
  };

  const handleCreateNewAccount = () => {
    setOpenLogInPage(false);
    setLoginMessage("");
    setOpenSignUpPage(true);
  };

  const handleLoginToAccount = () => {
    setLoginMessage("");
    setOpenSignUpPage(false);
    setMediaMode(true);
    setOpenLogInPage(true);
  };

  const handleSocialBtnClicked = () => {
    setMediaMode(false);
    setShowLogoutPage(false);
  };

  return (
    <main
      className="logout-page"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <span
        className="logout-background-wordmark"
        data-wordmark="akshara"
        aria-hidden="true"
      >
        akshara
      </span>
      <header className="logout-nav">
        <a className="logout-brand" href="/" aria-label="Akshara home">
          <span className="logout-brand-mark">a</span>
          <span>akshara</span>
        </a>

        <nav className="logout-navigation" aria-label="Main navigation">
          <a href="#about">About</a>
          <button type="button" onClick={onHelp}>
            Help
          </button>
          <button type="button" onClick={onContact}>
            Contact
          </button>
          <span className="logout-nav-divider" />
          <button
            className="logout-nav-login"
            type="button"
            onClick={handleLoginToAccount}
          >
            Log in
          </button>
          <button
            className="logout-nav-signup"
            type="button"
            onClick={handleCreateNewAccount}
          >
            Sign up <ArrowRight size={14} />
          </button>
        </nav>
      </header>

      <section
        className="logout-main"
        id="about"
        aria-labelledby="logout-title"
      >
        <p className="logout-eyebrow">
          <span />A space to grow
        </p>
        <h1 id="logout-title">
          Make your time online
          <br />
          <span>matter.</span>
        </h1>
        <p className="logout-description">
          Akshara brings meaningful content, skill-building, like-minded
          communities, and real-time private chats together in one thoughtful
          space.
        </p>

        <div className="logout-mode-picker" aria-label="Choose a space">
          <button
            className="logout-mode logout-mode-social"
            type="button"
            onClick={handleSocialBtnClicked}
          >
            <span className="logout-mode-icon">
              <UsersRound size={20} strokeWidth={1.8} aria-hidden="true" />
            </span>
            <span className="logout-mode-copy">
              <strong>Social</strong>
              <small>Discover · Learn · Connect</small>
            </span>
            <ArrowDownRight className="logout-mode-arrow" size={17} />
          </button>

          <button
            className="logout-mode logout-mode-private"
            type="button"
            onClick={handleLoginToAccount}
          >
            <span className="logout-mode-icon">
              <LockKeyhole size={19} strokeWidth={1.8} aria-hidden="true" />
            </span>
            <span className="logout-mode-copy">
              <strong>Private</strong>
              <small>One-to-one · Just for you</small>
            </span>
            <ArrowDownRight className="logout-mode-arrow" size={17} />
          </button>
        </div>
      </section>

      <footer className="logout-footer">
        <span>Akshara</span>
        <span>Find your people. Grow together.</span>
      </footer>

      {openLogInPage && (
        <LoginPage
          setOpenLogInPage={setOpenLogInPage}
          loginMessage={loginMessage}
          setLoginMessage={setLoginMessage}
          setOpenSignUpPage={setOpenSignUpPage}
          onLogin={onLogin}
        />
      )}

      {openSignUpPage && (
        <SignUpPage
          setOpenLogInPage={setOpenLogInPage}
          setOpenSignUpPage={setOpenSignUpPage}
        />
      )}
    </main>
  );
};

export default LogoutPage;
