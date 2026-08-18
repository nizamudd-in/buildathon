import "./PlaceholderNotice.css";

export default function PlaceholderNotice({ message }) {
  return (
    <div className="placeholder-notice" role="status" aria-live="polite">
      {message && <span className="placeholder-notice__pill text-technical">{message}</span>}
    </div>
  );
}
