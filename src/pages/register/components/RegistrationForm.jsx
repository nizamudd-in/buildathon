import { useState } from "react";
import { isValidEmail, isValidIndianPhone } from "../../../lib/validators";
import { event } from "../../../data/event";

const memberSlots = Array.from({ length: Math.max(event.maxTeamSize - 1, 0) }, (_, i) => i + 2);

function emptyMembers() {
  return memberSlots.map(() => ({ name: "", email: "" }));
}

export default function RegistrationForm({ onSubmit, submitting }) {
  const [teamName, setTeamName] = useState("");
  const [leaderName, setLeaderName] = useState("");
  const [leaderEmail, setLeaderEmail] = useState("");
  const [leaderPhone, setLeaderPhone] = useState("");
  const [members, setMembers] = useState(emptyMembers);
  const [errors, setErrors] = useState({});

  const updateMember = (index, field, value) => {
    setMembers((prev) => prev.map((m, i) => (i === index ? { ...m, [field]: value } : m)));
  };

  function validate() {
    const next = {};
    if (!teamName.trim()) next.teamName = "Team name is required.";
    if (!leaderName.trim()) next.leaderName = "Team leader name is required.";
    if (!leaderEmail.trim()) next.leaderEmail = "Team leader email is required.";
    else if (!isValidEmail(leaderEmail)) next.leaderEmail = "Enter a valid email address.";
    if (!leaderPhone.trim()) next.leaderPhone = "Team leader phone is required.";
    else if (!isValidIndianPhone(leaderPhone)) {
      next.leaderPhone = "Enter a valid 10-digit Indian mobile number.";
    }
    members.forEach((m, i) => {
      if (m.email.trim() && !isValidEmail(m.email)) {
        next[`member${i + 2}Email`] = `Member ${i + 2} email is invalid.`;
      }
    });
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (submitting) return;
    if (!validate()) return;

    onSubmit({
      teamName: teamName.trim(),
      leaderName: leaderName.trim(),
      leaderEmail: leaderEmail.trim(),
      leaderPhone: leaderPhone.trim(),
      members: members
        .map((m) => ({ name: m.name.trim(), email: m.email.trim() }))
        .filter((m) => m.name || m.email),
    });
  }

  return (
    <form className="reg-form" onSubmit={handleSubmit} noValidate>
      <fieldset className="reg-form__group">
        <legend className="reg-form__legend text-technical">// TEAM INFORMATION</legend>

        <label className="reg-field">
          <span className="reg-field__label text-technical">TEAM NAME *</span>
          <input
            className="reg-field__input"
            type="text"
            value={teamName}
            onChange={(e) => setTeamName(e.target.value)}
            autoComplete="off"
            aria-invalid={!!errors.teamName}
          />
          {errors.teamName && <span className="reg-field__error">{errors.teamName}</span>}
        </label>

        <label className="reg-field">
          <span className="reg-field__label text-technical">TEAM LEADER NAME *</span>
          <input
            className="reg-field__input"
            type="text"
            value={leaderName}
            onChange={(e) => setLeaderName(e.target.value)}
            autoComplete="name"
            aria-invalid={!!errors.leaderName}
          />
          {errors.leaderName && <span className="reg-field__error">{errors.leaderName}</span>}
        </label>

        <div className="reg-field-row">
          <label className="reg-field">
            <span className="reg-field__label text-technical">TEAM LEADER EMAIL *</span>
            <input
              className="reg-field__input"
              type="email"
              value={leaderEmail}
              onChange={(e) => setLeaderEmail(e.target.value)}
              autoComplete="email"
              aria-invalid={!!errors.leaderEmail}
            />
            {errors.leaderEmail && <span className="reg-field__error">{errors.leaderEmail}</span>}
          </label>

          <label className="reg-field">
            <span className="reg-field__label text-technical">TEAM LEADER PHONE *</span>
            <input
              className="reg-field__input"
              type="tel"
              value={leaderPhone}
              onChange={(e) => setLeaderPhone(e.target.value)}
              autoComplete="tel"
              placeholder="98765 43210"
              aria-invalid={!!errors.leaderPhone}
            />
            {errors.leaderPhone && <span className="reg-field__error">{errors.leaderPhone}</span>}
          </label>
        </div>
      </fieldset>

      {memberSlots.length > 0 && (
        <fieldset className="reg-form__group">
          <legend className="reg-form__legend text-technical">// TEAM MEMBERS (OPTIONAL)</legend>

          {memberSlots.map((slot, i) => (
            <div className="reg-field-row" key={slot}>
              <label className="reg-field">
                <span className="reg-field__label text-technical">MEMBER {slot} NAME</span>
                <input
                  className="reg-field__input"
                  type="text"
                  value={members[i].name}
                  onChange={(e) => updateMember(i, "name", e.target.value)}
                  autoComplete="off"
                />
              </label>
              <label className="reg-field">
                <span className="reg-field__label text-technical">MEMBER {slot} EMAIL</span>
                <input
                  className="reg-field__input"
                  type="email"
                  value={members[i].email}
                  onChange={(e) => updateMember(i, "email", e.target.value)}
                  autoComplete="off"
                  aria-invalid={!!errors[`member${slot}Email`]}
                />
                {errors[`member${slot}Email`] && (
                  <span className="reg-field__error">{errors[`member${slot}Email`]}</span>
                )}
              </label>
            </div>
          ))}
        </fieldset>
      )}

      <button type="submit" className="reg-submit-cta" disabled={submitting}>
        <span className="text-technical">{submitting ? "PROCESSING…" : "CONTINUE →"}</span>
      </button>
    </form>
  );
}
