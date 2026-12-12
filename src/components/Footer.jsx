
import {
  ArrowUpRight,
  MapPin,
  Mail,
  Phone,
  MessageCircle
} from 'lucide-react';

import Logo from './Logo.jsx';

import {
  hasAddress,
  hasPhone,
  hasWhatsApp,
  siteConfig
} from '../config.js';

export default function Footer({ onSectionNavigate }) {
  const year = new Date().getFullYear();

  const handleSectionClick = (event, sectionId) => {
    if (onSectionNavigate) {
      event.preventDefault();
      onSectionNavigate(sectionId);
    }
  };

  return (
    <footer className="site-footer">

      <div className="container footer__main">

        <div className="footer__brand-col">
          <Logo light />
          <p>Learning with clarity. Growing with confidence.</p>
        </div>

        <div className="footer__links">

          <span className="footer__heading">Explore</span>

          <a href="#about"
            onClick={(e) => handleSectionClick(e, 'about')}>
            About
          </a>

          <a href="#courses"
            onClick={(e) => handleSectionClick(e, 'courses')}>
            Courses
          </a>

          <a href="#why"
            onClick={(e) => handleSectionClick(e, 'why')}>
            Why Scholar
          </a>

          <a href="#contact"
            onClick={(e) => handleSectionClick(e, 'contact')}>
            Contact
          </a>

        </div>

        <div className="footer__contact">

          <span className="footer__heading">Contact</span>

          {hasPhone ? (
            <a href={siteConfig.phoneHref}>
              <Phone size={15} />
              {siteConfig.phoneDisplay || `+${siteConfig.phoneNumber}`}
            </a>
          ) : (
            <span><Phone size={15} /> Add phone number in settings</span>
          )}

          {hasWhatsApp ? (
            <a
              href={siteConfig.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={15} /> WhatsApp us
            </a>
          ) : (
            <span><MessageCircle size={15} /> WhatsApp not configured</span>
          )}

          {siteConfig.enquiryEmail ? (
            <a href={`mailto:${siteConfig.enquiryEmail}`}>
              <Mail size={15} /> {siteConfig.enquiryEmail}
            </a>
          ) : (
            <span><Mail size={15} /> Add enquiry email in settings</span>
          )}

          {hasAddress ? (
            <a
              href={siteConfig.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MapPin size={15} /> {siteConfig.address}
            </a>
          ) : (
            <span><MapPin size={15} /> Add centre address in settings</span>
          )}

        </div>

        <a
          className="footer__top"
          href="#home"
          aria-label="Back to top"
          onClick={(e) => handleSectionClick(e, 'home')}
        >
          <ArrowUpRight size={18} />
        </a>

      </div>

      <div className="container footer__bottom">
        <span>© {year} Scholar Coaching Center. All rights reserved.</span>
        <span>Built for curious minds.</span>
      </div>

    </footer>
  );
}
