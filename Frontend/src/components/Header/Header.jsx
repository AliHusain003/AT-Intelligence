function HamburgerIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <line x1="3" y1="6"  x2="21" y2="6" />
      <line x1="3" y1="12" x2="21" y2="12" />
      <line x1="3" y1="18" x2="21" y2="18" />
    </svg>
  );
}

export default function Header({ isDarkMode, onToggleTheme, onMobileMenuToggle }) {
  return (
    <header className="chat-header">
      <div className="header-left">
        {/* Hamburger — only visible on mobile via CSS */}
        <button className="mobile-menu-btn" onClick={onMobileMenuToggle} aria-label="Open sidebar">
          <HamburgerIcon />
        </button>
        <h2>AT Intelligence</h2>
        <span className="status-badge">Online</span>
      </div>
      <button className="theme-toggle" onClick={onToggleTheme} aria-label="Toggle theme">
        {isDarkMode ? '☀️ Light' : '🌙 Dark'}
      </button>
    </header>
  );
}
