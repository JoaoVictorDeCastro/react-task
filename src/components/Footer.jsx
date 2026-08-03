import "./Footer.css";

export default function Footer() {
  return (
    <footer className="site-footer">
      <span className="footer-copy">
        © {new Date().getFullYear()} Film{"{IN}"}hos
      </span>

      <div className="social-links">
        <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook">
          <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
            <path d="M13.5 9H15V6.5h-1.5C11.6 6.5 10 8.1 10 10.2V12H8v2.5h2V21h2.5v-6.5H15l.5-2.5h-3v-1.3c0-.7.4-1.7 1-1.7Z" />
          </svg>
        </a>
        <a href="https://x.com" target="_blank" rel="noreferrer" aria-label="X (Twitter)">
          <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
            <path d="M4 4l7.2 9.5L4.4 20H6l6-6.5 4.8 6.5H20l-7.5-9.9L19.3 4h-1.6l-5.5 6L8 4H4Zm2.7 1.4h1.8l9 12.2h-1.8l-9-12.2Z" />
          </svg>
        </a>
        <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="16" height="16">
            <rect x="4" y="4" width="16" height="16" rx="4" />
            <circle cx="12" cy="12" r="3.5" />
            <circle cx="16.2" cy="7.8" r="0.6" fill="currentColor" stroke="none" />
          </svg>
        </a>
      </div>
    </footer>
  );
}
