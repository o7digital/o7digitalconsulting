import Link from "next/link";

export default function O7Brand({ href }) {
  return (
    <Link className="o7-brand" href={href} aria-label="O7 Digital Consulting">
      <svg viewBox="0 0 80 45" aria-hidden="true">
        <circle cx="22" cy="22.5" r="16.5" fill="none" stroke="currentColor" strokeWidth="11" />
        <path d="M46 1.5H80L56 43.5H43L61 12H46Z" fill="#d7ff63" />
      </svg>
      <span>
        <span>Digital</span>
        <span>Consulting</span>
      </span>
    </Link>
  );
}
