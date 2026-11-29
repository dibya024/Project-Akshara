import React from "react";
import { X, ArrowRight } from "lucide-react";
import "./authentication.css";

const LoginPage = ({
  setOpenLogInPage,
  loginMessage,
  setLoginMessage,
  setOpenSignUpPage,
  
}) => {
  const handleLoginSubmit = (event) => {
    event.preventDefault();
    setLoginMessage("Login isn't connected to an account service yet.");
  };

  const handleCreateNewAccount = () => {
    setOpenLogInPage(false);
    setLoginMessage("");
    setOpenSignUpPage(true);
  };

  return (
    <div className="auth-overlay">
      <section
        className="auth-container"
        role="dialog"
        aria-modal="true"
        aria-labelledby="login-title"
      >
        <button
          className="auth-close"
          type="button"
          aria-label="Close login dialog"
          onClick={() => setOpenLogInPage(false)}
        >
          <X size={20} />
        </button>

        <div className="auth-brand">
          <span className="auth-brand-mark">A.</span>
          <span>Akshara</span>
        </div>

        <div className="auth-heading">
          <p className="auth-overline">WELCOME BACK</p>

          <h2 id="login-title">Login to continue.</h2>
        </div>

        <form className="auth-form" onSubmit={handleLoginSubmit}>
          <div className="auth-field">
            <label htmlFor="login-email">Email address</label>

            <input
              id="login-email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="name@example.com"
              required
            />
          </div>

          <div className="auth-field">
            <label htmlFor="login-password">Password</label>

            <input
              id="login-password"
              name="password"
              type="password"
              autoComplete="current-password"
              placeholder="Enter your password"
              required
            />
          </div>

          <button className="auth-submit" type="submit">
            <span>Sign in</span>
            <ArrowRight size={17} />
          </button>

          {loginMessage && (
            <p className="auth-message" role="status">
              {loginMessage}
            </p>
          )}
        </form>

        <div className="auth-bottom">
          <span>New to Akshara?</span>

          <button type="button" onClick={handleCreateNewAccount}>
            Create an account
          </button>
        </div>
      </section>
    </div>
  );
};

export default LoginPage;
