import React, { useState } from "react";
import { X, ArrowRight, Eye, EyeOff } from "lucide-react";
import "./authentication.css";

const SignUpPage = ({ setOpenSignUpPage, setOpenLogInPage }) => {
  const [showPassword, setShowPassword] = useState(false);

  const handleSignUpSubmit = (event) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    const userData = {
      name: formData.get("name"),
      email: formData.get("email"),
      password: formData.get("password"),
    };

    // Connect your signup API here.
    console.log(userData);
  };

  return (
    <div className="auth-overlay">
      <section
        className="auth-container signup-container"
        role="dialog"
        aria-modal="true"
        aria-labelledby="signup-title"
      >
        <button
          className="auth-close"
          type="button"
          aria-label="Close signup dialog"
          onClick={() => setOpenSignUpPage(false)}
        >
          <X size={19} />
        </button>

        <div className="auth-brand">
          <span className="auth-brand-mark">a.</span>
          <span>akshara</span>
        </div>

        <div className="auth-heading">
          <h2 id="signup-title">Join Akshara.</h2>

          <p className="auth-description">
            Create your account and connect with your community.
          </p>
        </div>

        <form className="auth-form signup-form" onSubmit={handleSignUpSubmit}>
          <div className="auth-field">
            <label htmlFor="signup-name">Full name</label>

            <input
              id="signup-name"
              name="name"
              type="text"
              autoComplete="name"
              placeholder="Enter your full name"
              required
            />
          </div>

          <div className="auth-field">
            <label htmlFor="signup-email">Email address</label>

            <input
              id="signup-email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="name@example.com"
              required
            />
          </div>

          <div className="auth-field">
            <label htmlFor="signup-password">Password</label>

            <div className="password-input-wrapper">
              <input
                id="signup-password"
                name="password"
                type={showPassword ? "text" : "password"}
                autoComplete="new-password"
                placeholder="Create a password"
                minLength={8}
                required
              />

              <button
                type="button"
                className="password-toggle"
                aria-label={showPassword ? "Hide password" : "Show password"}
                aria-pressed={showPassword}
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>

            <span className="password-hint">Use at least 8 characters.</span>
          </div>

          <div className="auth-field">
            <label htmlFor="signup-password">Verify Password</label>

            <div className="password-input-wrapper">
              <input
                id="signup-password"
                name="password"
                type={showPassword ? "text" : "password"}
                autoComplete="new-password"
                placeholder="Enter your new password"
                minLength={8}
                required
              />

              <button
                type="button"
                className="password-toggle"
                aria-label={showPassword ? "Hide password" : "Show password"}
                aria-pressed={showPassword}
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>
          </div>

          <button className="auth-submit" type="submit">
            <span>Create account</span>
            <ArrowRight size={17} />
          </button>
        </form>

        {/* Bottom */}
        <div className="signup-bottom">
          Already have an account?
          <button
            type="button"
            onClick={() => {
              setOpenSignUpPage(false);
              setOpenLogInPage(true);
            }}
          >
            Log in
          </button>
        </div>
      </section>
    </div>
  );
};

export default SignUpPage;
