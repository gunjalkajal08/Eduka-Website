import React, { useState } from 'react';
import {
  GraduationCap,
  Phone,
  MapPin,
  Mail,
  Send,
  ChevronRight,
  Facebook,
  Instagram,
  Youtube,
  MessageCircle,
} from 'lucide-react';
import './Footer.css';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer id="footer" className="site-footer">
      <div className="footer-main">
        <div className="container">
          <div className="footer-grid">
            {/* Brand Column */}
            <div className="footer-col footer-about">
              <a href="#home" className="footer-logo">
                <span className="brand-icon-wrap">
                  <GraduationCap size={24} strokeWidth={2.3} />
                </span>
                <span className="brand-wordmark">
                  <span className="footer-edu">edu</span>
                  <span className="brand-ka">ka</span>
                </span>
              </a>

              <p className="footer-desc">
                We are many variations of passages available but the majority have
                suffered alteration in some form by injected humour words
                believable.
              </p>

              <ul className="footer-contact-list">
                <li>
                  <span className="footer-contact-icon">
                    <Phone size={14} />
                  </span>
                  <a href="tel:+21236547898">+2 123 654 7898</a>
                </li>
                <li>
                  <span className="footer-contact-icon">
                    <MapPin size={14} />
                  </span>
                  <span>25/B Milford Road, New York</span>
                </li>
                <li>
                  <span className="footer-contact-icon">
                    <Mail size={14} />
                  </span>
                  <a href="mailto:info@example.com">info@example.com</a>
                </li>
              </ul>
            </div>

            {/* Quick Links */}
            <div className="footer-col">
              <h4 className="footer-heading">Quick Links</h4>
              <ul className="footer-links">
                <li>
                  <a href="#about">
                    <ChevronRight size={14} /> About Us
                  </a>
                </li>
                <li>
                  <a href="#features">
                    <ChevronRight size={14} /> Academics
                  </a>
                </li>
                <li>
                  <a href="#courses">
                    <ChevronRight size={14} /> Our Courses
                  </a>
                </li>
                <li>
                  <a href="#stats">
                    <ChevronRight size={14} /> Admissions
                  </a>
                </li>
                <li>
                  <a href="#footer">
                    <ChevronRight size={14} /> Terms Of Service
                  </a>
                </li>
              </ul>
            </div>

            {/* Our Campus */}
            <div className="footer-col">
              <h4 className="footer-heading">Our Campus</h4>
              <ul className="footer-links">
                <li>
                  <a href="#features">
                    <ChevronRight size={14} /> Campus Safety
                  </a>
                </li>
                <li>
                  <a href="#about">
                    <ChevronRight size={14} /> Student Activities
                  </a>
                </li>
                <li>
                  <a href="#about">
                    <ChevronRight size={14} /> Academic Department
                  </a>
                </li>
                <li>
                  <a href="#courses">
                    <ChevronRight size={14} /> Planning &amp; Administration
                  </a>
                </li>
                <li>
                  <a href="#features">
                    <ChevronRight size={14} /> Facility Services
                  </a>
                </li>
              </ul>
            </div>

            {/* Newsletter */}
            <div className="footer-col">
              <h4 className="footer-heading">Newsletter</h4>
              <p className="footer-newsletter-desc">
                Subscribe Our Newsletter To Get Latest Update And News.
              </p>

              <form className="footer-newsletter-form" onSubmit={handleSubscribe}>
                <input
                  type="email"
                  placeholder="Your Email"
                  aria-label="Email address"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setSubscribed(false);
                  }}
                  required
                />
                <button type="submit" className="theme-btn footer-sub-btn">
                  <span>Subscribe Now</span>
                  <Send size={14} />
                </button>
              </form>

              {subscribed && (
                <p className="footer-sub-success">
                  Thank you for subscribing to Eduka updates!
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p className="copyright-text">
            &copy; Copyright {new Date().getFullYear()} <span>Eduka</span> All
            Rights Reserved.
          </p>

          <div className="footer-socials">
            <a href="#facebook" aria-label="Facebook" onClick={(e) => e.preventDefault()}>
              <Facebook size={15} />
            </a>
            <a href="#instagram" aria-label="Instagram" onClick={(e) => e.preventDefault()}>
              <Instagram size={15} />
            </a>
            <a href="#youtube" aria-label="YouTube" onClick={(e) => e.preventDefault()}>
              <Youtube size={15} />
            </a>
            <a href="#whatsapp" aria-label="WhatsApp" onClick={(e) => e.preventDefault()}>
              <MessageCircle size={15} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
