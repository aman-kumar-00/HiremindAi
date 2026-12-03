import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthLayout from "../components/AuthLayout";
import PasswordField from "../components/PasswordField";

function SignupPage() {
  const navigate = useNavigate();
  const [error, setError] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;

    const password = new FormData(form).get("password");
    const confirmPassword = new FormData(form).get("confirmPassword");
    if (typeof password !== "string" || password.length < 8) {
      setError("Your password must be at least 8 characters.");
      return;
    }
    if (password !== confirmPassword) {
      setError("Your passwords do not match.");
      return;
    }

    setError("");
    navigate("/upload");
  }

  return (
    <AuthLayout>
      <span className="eyebrow">Start your journey</span>
      <h1>Create your account</h1>
      <p className="auth-subtitle">Set up your HireMind career workspace.</p>
      <form onSubmit={handleSubmit}>
        <div className="form-field">
          <label htmlFor="full-name">Full name</label>
          <input id="full-name" name="name" type="text" autoComplete="name" placeholder="Your full name" required />
        </div>
        <div className="form-field">
          <label htmlFor="signup-email">Email address</label>
          <input
            id="signup-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            required
          />
        </div>
        <PasswordField id="signup-password" label="Password" autoComplete="new-password" hint="Use at least 8 characters." />
        <PasswordField
          id="confirm-password"
          name="confirmPassword"
          label="Confirm password"
          autoComplete="new-password"
          placeholder="Re-enter your password"
        />
        {error && <p className="form-error" role="alert">{error}</p>}
        <button className="button full-width" type="submit">
          Create account <span aria-hidden="true">→</span>
        </button>
      </form>
      <p className="auth-footnote">
        Already registered? <Link className="text-link" to="/login">Log in</Link>
      </p>
      <p className="auth-legal">By continuing, you agree to our Terms of Service and Privacy Policy.</p>
    </AuthLayout>
  );
}

export default SignupPage;
