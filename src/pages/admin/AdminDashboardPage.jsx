import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAdminAuth } from "../../hooks/useAdminAuth";
import {
  adminListRegistrations,
  adminVerifyPayment,
  adminRejectPayment,
  adminResendConfirmation,
  ApiError,
} from "../../lib/api";
import "./Admin.css";

function StatusPill({ status }) {
  return <span className={`admin-pill admin-pill--${status}`}>{status.replace(/_/g, " ")}</span>;
}

export default function AdminDashboardPage() {
  const { token, isAuthenticated, logout, handleUnauthorized } = useAdminAuth();
  const navigate = useNavigate();

  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [busyId, setBusyId] = useState(null);
  const [rowMessages, setRowMessages] = useState({});

  const load = useCallback(async () => {
    if (!token) return;
    setLoading(true);
    setError("");
    try {
      const data = await adminListRegistrations(token);
      setRegistrations(data);
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) {
        handleUnauthorized();
        navigate("/admin/login", { replace: true });
        return;
      }
      setError(err instanceof ApiError ? err.message : "Failed to load registrations.");
    } finally {
      setLoading(false);
    }
  }, [token, handleUnauthorized, navigate]);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate("/admin/login", { replace: true });
      return;
    }
    load();
  }, [isAuthenticated, navigate, load]);

  async function runAction(id, action, successMessage) {
    setBusyId(id);
    setRowMessages((m) => ({ ...m, [id]: "" }));
    try {
      const result = await action();
      setRegistrations((prev) => prev.map((r) => (r.id === id ? result.registration : r)));
      const emailNote =
        "emailSent" in result
          ? result.emailSent
            ? " Email sent."
            : " Email failed to send (registration still valid)."
          : "";
      setRowMessages((m) => ({ ...m, [id]: `${successMessage}${emailNote}` }));
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) {
        handleUnauthorized();
        navigate("/admin/login", { replace: true });
        return;
      }
      setRowMessages((m) => ({
        ...m,
        [id]: err instanceof ApiError ? err.message : "Action failed.",
      }));
    } finally {
      setBusyId(null);
    }
  }

  return (
    <section className="admin-dashboard">
      <header className="admin-dashboard__header">
        <div>
          <p className="admin-login__eyebrow text-technical">// BUILTATHON ADMIN</p>
          <h1 className="admin-login__title text-display" style={{ fontSize: "clamp(24px,3vw,36px)" }}>
            PAYMENT VERIFICATION
          </h1>
        </div>
        <div className="admin-dashboard__actions">
          <button type="button" className="admin-btn" onClick={load} disabled={loading}>
            {loading ? "REFRESHING…" : "REFRESH"}
          </button>
          <button
            type="button"
            className="admin-btn admin-btn--ghost"
            onClick={() => {
              logout();
              navigate("/admin/login", { replace: true });
            }}
          >
            LOG OUT
          </button>
        </div>
      </header>

      {error && <p className="reg-field__error" role="alert">{error}</p>}

      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Registration ID</th>
              <th>Team</th>
              <th>Leader</th>
              <th>Phone</th>
              <th>Email</th>
              <th>Amount</th>
              <th>Method</th>
              <th>UTR</th>
              <th>Payment</th>
              <th>Registered</th>
              <th>Email</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {registrations.map((r) => {
              const canVerifyOrReject = r.paymentStatus === "pending_verification" && !!r.utr;
              const canResend =
                r.registrationStatus === "confirmed" &&
                r.paymentStatus === "paid" &&
                r.paymentVerified;
              const busy = busyId === r.id;

              return (
                <tr key={r.id}>
                  <td className="admin-table__mono">{r.registrationNumber || "—"}</td>
                  <td>{r.teamName}</td>
                  <td>{r.leaderName}</td>
                  <td className="admin-table__mono">{r.leaderPhone}</td>
                  <td>{r.leaderEmail}</td>
                  <td>₹{r.amount}</td>
                  <td>{r.paymentMethod}</td>
                  <td className="admin-table__mono">{r.utr || "—"}</td>
                  <td>
                    <StatusPill status={r.paymentStatus} />
                  </td>
                  <td>{new Date(r.createdAt).toLocaleString()}</td>
                  <td>
                    {r.confirmationEmailSent ? (
                      <span className="admin-pill admin-pill--paid">Sent ✓</span>
                    ) : r.registrationStatus === "confirmed" ? (
                      <span className="admin-pill admin-pill--rejected">Failed</span>
                    ) : (
                      "—"
                    )}
                  </td>
                  <td className="admin-table__actions">
                    {canVerifyOrReject && (
                      <>
                        <button
                          type="button"
                          className="admin-btn admin-btn--verify"
                          disabled={busy}
                          onClick={() =>
                            runAction(
                              r.id,
                              () => adminVerifyPayment(r.id, token),
                              "Payment verified."
                            )
                          }
                        >
                          VERIFY
                        </button>
                        <button
                          type="button"
                          className="admin-btn admin-btn--reject"
                          disabled={busy}
                          onClick={() =>
                            runAction(
                              r.id,
                              () => adminRejectPayment(r.id, token),
                              "Payment rejected."
                            )
                          }
                        >
                          REJECT
                        </button>
                      </>
                    )}
                    {canResend && (
                      <button
                        type="button"
                        className="admin-btn"
                        disabled={busy}
                        onClick={() =>
                          runAction(
                            r.id,
                            () => adminResendConfirmation(r.id, token),
                            "Resend attempted."
                          )
                        }
                      >
                        RESEND EMAIL
                      </button>
                    )}
                    {rowMessages[r.id] && (
                      <p className="admin-table__row-message">{rowMessages[r.id]}</p>
                    )}
                  </td>
                </tr>
              );
            })}
            {!loading && registrations.length === 0 && (
              <tr>
                <td colSpan={12} className="admin-table__empty">
                  No registrations yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
