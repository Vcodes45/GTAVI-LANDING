import { useState, useEffect, useCallback } from 'react';

const NAV_LINKS = ['Home', 'Story', 'Characters', 'Media'];

const NavBar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock body scroll when drawer is open
  useEffect(() => {
    if (drawerOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [drawerOpen]);

  const handleNavClick = useCallback((e, link) => {
    e.preventDefault();
    setDrawerOpen(false);
    const target = document.getElementById(link.toLowerCase());
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <>
      <nav className={scrolled ? 'scrolled' : ''}>
        <img src="/images/nav-logo.svg" className="scale-90" alt="Rockstar Games" />

        <ul className="nav-links">
          {NAV_LINKS.map((link) => (
            <li key={link}>
              <a
                href={`#${link.toLowerCase()}`}
                onClick={(e) => handleNavClick(e, link)}
              >
                {link}
              </a>
            </li>
          ))}
        </ul>

        <button className="preorder-btn" aria-label="Pre-order now">
          Pre-Order
        </button>

        <button
          className={`mobile-menu-btn ${drawerOpen ? 'open' : ''}`}
          onClick={() => setDrawerOpen(!drawerOpen)}
          aria-label="Toggle menu"
        >
          <span />
          <span />
          <span />
        </button>
      </nav>

      {/* Mobile Drawer */}
      <div className={`mobile-drawer ${drawerOpen ? 'open' : ''}`}>
        {NAV_LINKS.map((link) => (
          <a
            key={link}
            href={`#${link.toLowerCase()}`}
            onClick={(e) => handleNavClick(e, link)}
          >
            {link}
          </a>
        ))}
        <button
          className="preorder-btn-mobile"
          onClick={() => setDrawerOpen(false)}
        >
          Pre-Order
        </button>
      </div>
    </>
  )
}

export default NavBar