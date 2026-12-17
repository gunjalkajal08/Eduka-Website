import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpenCheck } from 'lucide-react';
import heroBg from '../assets/images/hero-bg.jpg';
import './Hero.css';

const HERO_SLIDES = [
  {
    tagline: 'WELCOME TO EDUKA!',
    titlePrefix: 'Start Your Beautiful',
    titleHighlight: 'Bright',
    titlePrefix2: 'And ',
    titleSuffix: ' Future',
    description:
      'There are many variations of passages orem psum available but the majority have suffered alteration in some repeat predefined chunks form injected humour.',
  },
  {
    tagline: 'WELCOME TO EDUKA!',
    titlePrefix: 'Build Your Knowledge',
    titleHighlight: 'Bright',
    titlePrefix2: 'For A ',
    titleSuffix: ' Career',
    description:
      'Discover accredited degree programs, experienced faculty mentors, and global campus hubs designed to help every student thrive academically.',
  },
  {
    tagline: 'WELCOME TO EDUKA!',
    titlePrefix: 'Shape A Better World',
    titleHighlight: 'Quality',
    titlePrefix2: 'With ',
    titleSuffix: ' Learning',
    description:
      'Join thousands of motivated learners advancing their future through hands-on workshops, modern libraries, and flexible study pathways.',
  },
];

export default function Hero({ onApplyClick }) {
  const [activeSlide, setActiveSlide] = useState(0);

  const handlePrev = () => {
    setActiveSlide((prev) => (prev === 0 ? HERO_SLIDES.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveSlide((prev) => (prev === HERO_SLIDES.length - 1 ? 0 : prev + 1));
  };

  const slide = HERO_SLIDES[activeSlide];

  return (
    <section
      id="home"
      className="hero-section"
      style={{ backgroundImage: `url(${heroBg})` }}
    >
      <div className="hero-overlay" />

      <button
        type="button"
        className="hero-slider-arrow hero-arrow-left"
        aria-label="Previous slide"
        onClick={handlePrev}
      >
        <ArrowLeft size={20} />
      </button>

      <button
        type="button"
        className="hero-slider-arrow hero-arrow-right"
        aria-label="Next slide"
        onClick={handleNext}
      >
        <ArrowRight size={20} />
      </button>

      <div className="container hero-container">
        <div className="hero-content">
          <div className="hero-tagline">
            <BookOpenCheck size={17} strokeWidth={2.2} />
            <span>{slide.tagline}</span>
          </div>

          <h1 className="hero-title">
            {slide.titlePrefix}
            <br />
            {slide.titlePrefix2}
            <span>{slide.titleHighlight}</span>
            {slide.titleSuffix}
          </h1>

          <p className="hero-description">{slide.description}</p>

          <div className="hero-buttons">
            <a
              href="#courses"
              className="theme-btn"
              onClick={(e) => {
                if (onApplyClick) {
                  e.preventDefault();
                  onApplyClick();
                }
              }}
            >
              <span>Apply Now</span>
              <ArrowRight size={15} />
            </a>

            <a href="#about" className="theme-btn theme-btn-white">
              <span>Learn More</span>
              <ArrowRight size={15} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
