export default function Footer() {
  return (
    <footer className="site-footer">
      <span>© {new Date().getFullYear()} Film{"{IN}"}hos</span>
      <div className="social-links">
        <a href="https://instagram.com" target="_blank" rel="noreferrer">
          Instagram
        </a>
        <a href="https://twitter.com" target="_blank" rel="noreferrer">
          Twitter
        </a>
        <a href="https://facebook.com" target="_blank" rel="noreferrer">
          Facebook
        </a>
        <a href="https://youtube.com" target="_blank" rel="noreferrer">
          YouTube
        </a>
      </div>
    </footer>
  );
}
