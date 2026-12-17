import React from 'react';
import {
  BookOpenCheck,
  Award,
  BookOpen,
  Globe,
  ArrowRight,
  PhoneCall,
} from 'lucide-react';
import aboutImg1 from '../assets/images/about-1.jpg';
import aboutImg2 from '../assets/images/about-2.jpg';
import aboutImg3 from '../assets/images/about-3.jpg';
import './About.css';

export default function About() {
  return (
    <section id="about" className="about-section">
      <div className="container">
        <div className="about-grid">
          {/* Left Side Collage */}
          <div className="about-left">
            <div className="about-collage">
              <div className="about-col-1">
                <div className="about-img-1-wrap">
                  <img
                    src={aboutImg1}
                    alt="Student reading textbook at desk"
                    className="about-img-1"
                  />
                </div>
                <div className="about-experience-badge">
                  <div className="about-exp-icon">
                    <Award size={28} strokeWidth={2} />
                  </div>
                  <div className="about-exp-text">
                    <strong>30 Years Of</strong>
                    <span>Quality Service</span>
                  </div>
                </div>
              </div>

              <div className="about-col-2">
                <div className="about-img-2-ring">
                  <img
                    src={aboutImg2}
                    alt="Students collaborating on laptop"
                    className="about-img-2"
                  />
                </div>
                <div className="about-img-3-wrap">
                  <img
                    src={aboutImg3}
                    alt="Lecturer mentoring student at laptop"
                    className="about-img-3"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right Side Content */}
          <div className="about-right">
            <div className="site-title-tagline">
              <BookOpenCheck size={16} strokeWidth={2.2} />
              <span>About Us</span>
            </div>

            <h2 className="site-heading">
              Our Education System
              <br />
              <span>Inspires</span> You More.
            </h2>

            <p className="about-lead">
              There are many variations of passages available but the majority have
              suffered alteration in some form by injected humour randomised words
              which don&apos;t look even slightly believable. If you are going to
              use passage.
            </p>

            <div className="about-content-grid">
              <div className="about-items-list">
                <div className="about-item">
                  <div className="about-item-icon">
                    <BookOpen size={24} strokeWidth={1.9} />
                  </div>
                  <div className="about-item-body">
                    <h4>Education Services</h4>
                    <p>
                      It is a long established fact that reader will to using
                      content.
                    </p>
                  </div>
                </div>

                <div className="about-item">
                  <div className="about-item-icon">
                    <Globe size={24} strokeWidth={1.9} />
                  </div>
                  <div className="about-item-body">
                    <h4>International Hubs</h4>
                    <p>
                      It is a long established fact that reader will to using
                      content.
                    </p>
                  </div>
                </div>
              </div>

              <div className="about-quote-box">
                <p>
                  It is a long established fact that a reader will be distracted by
                  the content of a page when looking at its reader for the long
                  words layout.
                </p>
                <span className="about-quote-mark" aria-hidden="true">
                  99
                </span>
              </div>
            </div>

            <div className="about-bottom">
              <a href="#courses" className="theme-btn">
                <span>Discover More</span>
                <ArrowRight size={15} />
              </a>

              <a href="tel:+21236547898" className="about-phone-box">
                <span className="about-phone-icon">
                  <PhoneCall size={20} strokeWidth={2} />
                </span>
                <span className="about-phone-info">
                  <small>Call Now</small>
                  <strong>+2 123 654 7898</strong>
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
