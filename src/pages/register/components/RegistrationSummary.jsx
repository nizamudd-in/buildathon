import { event } from "../../../data/event";

export default function RegistrationSummary({ registration, onProceed, onBack, proceeding }) {
  return (
    <div className="reg-summary">
      <div className="reg-summary__row">
        <span className="reg-summary__label text-technical">TEAM</span>
        <span className="reg-summary__value">{registration.teamName}</span>
      </div>
      <div className="reg-summary__row">
        <span className="reg-summary__label text-technical">TEAM LEADER</span>
        <span className="reg-summary__value">{registration.leaderName}</span>
      </div>
      <div className="reg-summary__row">
        <span className="reg-summary__label text-technical">TEAM MEMBERS</span>
        <span className="reg-summary__value">{registration.memberCount}</span>
      </div>
      <div className="reg-summary__divider" aria-hidden="true" />
      <div className="reg-summary__row">
        <span className="reg-summary__label text-technical">REGISTRATION FEE</span>
        <span className="reg-summary__value">₹{event.registrationFee}</span>
      </div>
      <div className="reg-summary__row reg-summary__row--total">
        <span className="reg-summary__label text-technical">TOTAL</span>
        <span className="reg-summary__value reg-summary__value--total">
          ₹{event.registrationFee}
        </span>
      </div>

      <div className="reg-summary__actions">
        <button type="button" className="reg-summary__back text-technical" onClick={onBack}>
          ← EDIT DETAILS
        </button>
        <button
          type="button"
          className="reg-submit-cta"
          onClick={onProceed}
          disabled={proceeding}
        >
          <span className="text-technical">
            {proceeding ? "PLEASE WAIT…" : "PROCEED TO PAYMENT →"}
          </span>
        </button>
      </div>
    </div>
  );
}
