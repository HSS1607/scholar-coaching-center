
import { useEffect, useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import Logo from './Logo.jsx';

const links = [
  { label: 'About', href: '#about' },
  { label: 'Courses', href: '#courses' },
  { label: 'Why Scholar', href: '#why' },
  { label: 'Student stories', href: '#stories' },
];

export default function Header({ onSectionNavigate }) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };

    window.addEventListener('keydown', closeOnEscape);

    return () => window.removeEventListener('keydown', closeOnEscape);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  const handleSectionClick = (event, href) => {
    closeMenu();

    if (onSectionNavigate) {
      event.preventDefault();
      onSectionNavigate(href.replace(/^#/, ''));
    }
  };

  const handleEnquiryClick = (event) =>
    handleSectionClick(event, '#contact');

  return (
    <header className="site-header">

      <div className="container header__inner">

        <Logo />

        <nav className="main-nav" aria-label="Main navigation">

          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(event) =>
                handleSectionClick(event, link.href)
              }
            >
              {link.label}
            </a>
          ))}

        </nav>

        <a
          className="button button--primary header__cta"
          href="#contact"
          onClick={handleEnquiryClick}
        >
          Enquire now <ArrowUpRight size={16} />
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((value) => !value)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

      </div>

      <nav
        id="mobile-navigation"
        className={`mobile-nav ${menuOpen ? 'mobile-nav--open' : ''}`}
        aria-label="Mobile navigation"
      >

        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            onClick={(event) =>
              handleSectionClick(event, link.href)
            }
          >
            {link.label}
          </a>
        ))}

        <a
          href="#contact"
          className="mobile-nav__cta"
          onClick={handleEnquiryClick}
        >
          Make an enquiry <ArrowUpRight size={16} />
        </a>

      </nav>

    </header>
  );
}
