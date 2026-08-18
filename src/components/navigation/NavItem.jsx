export default function NavItem({ label, href, active, onClick }) {
  return (
    <a
      href={href}
      className={`nav-item text-technical${active ? " nav-item--active" : ""}`}
      onClick={onClick}
    >
      {label}
    </a>
  );
}
