import React, { useState } from 'react';
import {
  MapPin,
  Mail,
  Phone,
  Search,
  ChevronDown,
  Pencil,
  Menu,
  X,
  Facebook,
  Instagram,
  Youtube,
  MessageCircle,
  GraduationCap,
} from 'lucide-react';
import './Header.css';

const NAV_ITEMS = [
  { label: 'Home', href: '#home', hasDropdown: true, active: true },
  { label: 'Courses', href: '#courses', hasDropdown: true },
  { label: 'Academics', href: '#features', hasDropdown: true },
  { label: 'Pages', href: '#about', hasDropdown: true },
  { label: 'Admissions', href: '#stats', hasDropdown: true },
  { label: 'Blog', href: '#courses', hasDropdown: true },
  { label: 'Contact', href: '#footer', hasDropdown: false },
];

export default function Header({ onOpenSearch, onApplyClick }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="site-header">
      {/* Top Info Bar */}
      <div className="header-top">
        <div className="header-top-orange-bg" aria-hidden="true" />
        <div className="header-top-green-bg" aria-hidden="true" />
        <div className="container header-top-inner">
          <div className="header-top-left">
            <span className="follow-label">Follow Us:</span>
            <div className="social-icons">
              <a href="#facebook" aria-label="Facebook" onClick={(e) => e.preventDefault()}>
                <Facebook size={13} strokeWidth={2.2} />
              </a>
              <a href="#instagram" aria-label="Instagram" onClick={(e) => e.preventDefault()}>
                <Instagram size={13} strokeWidth={2.2} />
              </a>
              <a href="#youtube" aria-label="YouTube" onClick={(e) => e.preventDefault()}>
                <Youtube size={13} strokeWidth={2.2} />
              </a>
              <a href="#whatsapp" aria-label="WhatsApp" onClick={(e) => e.preventDefault()}>
                <MessageCircle size={13} strokeWidth={2.2} />
              </a>
            </div>
          </div>

          <div className="header-top-right">
            <a href="#footer" className="top-contact-item">
              <MapPin size={14} className="top-contact-icon" />
              <span>25/B Milford Road, New York</span>
            </a>
            <a href="mailto:info@example.com" className="top-contact-item">
              <Mail size={14} className="top-contact-icon" />
              <span>info@example.com</span>
            </a>
            <a href="tel:+21236547898" className="top-contact-item">
              <Phone size={14} className="top-contact-icon" />
              <span>+2 123 654 7898</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="main-navbar" aria-label="Primary navigation">
        <div className="container navbar-inner">
          <a href="#home" className="brand-logo">
            <span className="brand-icon-wrap">
              <GraduationCap size={26} strokeWidth={2.3} />
            </span>
            <span className="brand-wordmark">
              <span className="brand-edu">edu</span>
              <span className="brand-ka">ka</span>
            </span>
          </a>

          <ul className={`nav-links ${mobileMenuOpen ? 'open' : ''}`}>
            {NAV_ITEMS.map((item) => (
              <li key={item.label} className={item.active ? 'active' : ''}>
                <a href={item.href} onClick={handleLinkClick}>
                  <span>{item.label}</span>
                  {item.hasDropdown && <ChevronDown size={14} strokeWidth={2.2} />}
                </a>
              </li>
            ))}
            <li className="mobile-only-apply">
              <a
                href="#courses"
                className="theme-btn"
                onClick={(e) => {
                  handleLinkClick();
                  if (onApplyClick) {
                    e.preventDefault();
                    onApplyClick();
                  }
                }}
              >
                <Pencil size={14} />
                <span>Apply Now</span>
              </a>
            </li>
          </ul>

          <div className="navbar-actions">
            <button
              type="button"
              className="search-icon-btn"
              aria-label="Search courses"
              onClick={onOpenSearch}
            >
              <Search size={19} strokeWidth={2.2} />
            </button>

            <a
              href="#courses"
              className="theme-btn nav-apply-btn"
              onClick={(e) => {
                if (onApplyClick) {
                  e.preventDefault();
                  onApplyClick();
                }
              }}
            >
              <Pencil size={14} />
              <span>Apply Now</span>
            </a>

            <button
              type="button"
              className="mobile-toggle-btn"
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
}
