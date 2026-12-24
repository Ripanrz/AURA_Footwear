import { useState } from "react";

interface SiteHeaderProps {
  cartCount: number;
  onCart: () => void;
  onSearch: () => void;
  onWishlist: () => void;
  onAccount: () => void;
}

export function SiteHeader({ cartCount, onCart, onSearch, onWishlist, onAccount }: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="header-inner">
        <a className="brand-link" href="#home" aria-label="AURA Footwear home" onClick={closeMenu}>
          <img src="/brand/aura-logo.svg" alt="AURA Footwear" />
        </a>

        <nav className="desktop-nav" aria-label="Primary navigation">
          <a href="#collection">Collection</a>
          <a href="#craft">Our craft</a>
          <a href="#standard">The AURA standard</a>
        </nav>

        <div className="header-actions">
          <button className="icon-button" type="button" aria-label="Search collection" onClick={onSearch}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 5 5"/></svg>
          </button>
          <button className="icon-button" type="button" aria-label="Open wishlist" onClick={onWishlist}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.8 8.8c0 5.2-8.8 11-8.8 11s-8.8-5.8-8.8-11A4.8 4.8 0 0 1 12 6.1a4.8 4.8 0 0 1 8.8 2.7Z"/></svg>
          </button>
          <button className="icon-button" type="button" aria-label="Account" onClick={onAccount}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="3.5"/><path d="M4.5 20c.8-3.5 3.3-5.3 7.5-5.3s6.7 1.8 7.5 5.3"/></svg>
          </button>
          <button className="icon-button cart-action" type="button" aria-label={"Shopping bag, " + cartCount + " items"} onClick={onCart}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 8h15l1 12h-17l1-12Z"/><path d="M8 9V6a4 4 0 0 1 8 0v3"/></svg>
            <span className="cart-badge" aria-live="polite">{cartCount}</span>
          </button>
          <button className="icon-button mobile-menu-toggle" type="button" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} aria-controls="mobile-navigation" onClick={() => setMenuOpen((open) => !open)}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d={menuOpen ? "m6 6 12 12M18 6 6 18" : "M4 7h16M4 12h16M4 17h16"}/></svg>
          </button>
        </div>
      </div>
      {menuOpen && (
        <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation">
          <a href="#collection" onClick={closeMenu}>Collection</a>
          <a href="#craft" onClick={closeMenu}>Our craft</a>
          <a href="#standard" onClick={closeMenu}>The AURA standard</a>
        </nav>
      )}
    </header>
  );
}
