import React, { useState } from "react";
import { X, ArrowRight } from "lucide-react";

import "./authentication.css";
import { loginAccount } from "../api/auth";

const LoginPage = ({
  setOpenLogInPage,
  loginMessage,
  setLoginMessage,
  setOpenSignUpPage,
  onLogin,
}) => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleLoginSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    setLoginMessage("");
    setIsSubmitting(true);

    try {
      const user = await loginAccount({
        email: formData.get("email"),
        password: formData.get("password"),
      });
      onLogin(user);
      setOpenLogInPage(false);
    } catch (error) {
      setLoginMessage(error instanceof Error ? error.message : "Login failed");
    } finally {
      setIsSubmitting(false);
    }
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

          <button className="auth-submit" type="submit" disabled={isSubmitting}>
            <span>{isSubmitting ? "Signing you in..." : "Sign in"}</span>
            <ArrowRight size={18} />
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
