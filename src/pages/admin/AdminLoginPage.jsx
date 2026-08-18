import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { adminLogin, ApiError } from "../../lib/api";
import { useAdminAuth } from "../../hooks/useAdminAuth";
import "./Admin.css";

export default function AdminLoginPage() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const { login } = useAdminAuth();
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    setError("");
    try {
      const { token } = await adminLogin(password);
      login(token);
      navigate("/admin", { replace: true });
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Login failed.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="admin-login">
      <form className="admin-login__panel" onSubmit={handleSubmit}>
        <p className="admin-login__eyebrow text-technical">// BUILTATHON ADMIN</p>
        <h1 className="admin-login__title text-display">ORGANIZER ACCESS</h1>

        <label className="reg-field">
          <span className="reg-field__label text-technical">PASSWORD</span>
          <input
            className="reg-field__input"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
            autoFocus
          />
        </label>

        {error && <p className="reg-field__error" role="alert">{error}</p>}

        <button type="submit" className="reg-submit-cta" disabled={submitting}>
          <span className="text-technical">{submitting ? "SIGNING IN…" : "SIGN IN →"}</span>
        </button>
      </form>
    </section>
  );
}
