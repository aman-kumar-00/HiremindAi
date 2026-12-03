import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthLayout from "../components/AuthLayout";
import PasswordField from "../components/PasswordField";

function LoginPage() {
  const navigate = useNavigate();
  const [googleMessage, setGoogleMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;

    navigate("/upload");
  }

  return (
    <AuthLayout>
      <span className="eyebrow">Welcome back</span>
      <h1>Log in to HireMind</h1>
      <p className="auth-subtitle">Pick up where you left off on your career journey.</p>
      <form onSubmit={handleSubmit}>
        <div className="form-field">
          <label htmlFor="login-email">Email address</label>
          <input
            id="login-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            required
          />
        </div>
        <PasswordField id="login-password" label="Password" autoComplete="current-password" />
        <button className="button full-width" type="submit">
          Log in <span aria-hidden="true">→</span>
        </button>
      </form>
      <div className="form-divider">or</div>
      <button
        className="button google-button"
        type="button"
        onClick={() => setGoogleMessage("Google sign-in is not connected in this demo.")}
      >
        <span className="google-mark" aria-hidden="true">G</span>
        Continue with Google
      </button>
      {googleMessage && <p className="form-info" role="status">{googleMessage}</p>}
      <p className="auth-footnote">
        New to HireMind? <Link className="text-link" to="/signup">Create an account</Link>
      </p>
      <p className="auth-legal">This demo uses local-only behavior. No account data is sent anywhere.</p>
    </AuthLayout>
  );
}

export default LoginPage;
