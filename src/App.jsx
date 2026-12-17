import React, { useState } from 'react';
import { X, Search, CheckCircle2 } from 'lucide-react';
import Header from './components/Header';
import Hero from './components/Hero';
import FeatureCards from './components/FeatureCards';
import About from './components/About';
import Statistics from './components/Statistics';
import Courses, { COURSES_DATA } from './components/Courses';
import Footer from './components/Footer';
import './App.css';

export default function App() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [applyModalOpen, setApplyModalOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [applySubmitted, setApplySubmitted] = useState(false);
  const [applicantName, setApplicantName] = useState('');
  const [applicantEmail, setApplicantEmail] = useState('');

  const filteredCourses = COURSES_DATA.filter(
    (c) =>
      c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const openApplyForCourse = (course = null) => {
    setSelectedCourse(course);
    setApplySubmitted(false);
    setApplyModalOpen(true);
  };

  const handleApplySubmit = (e) => {
    e.preventDefault();
    if (!applicantName.trim() || !applicantEmail.trim()) return;
    setApplySubmitted(true);
    setApplicantName('');
    setApplicantEmail('');
  };

  return (
    <div className="eduka-app">
      <Header
        onOpenSearch={() => setSearchOpen(true)}
        onApplyClick={() => openApplyForCourse(null)}
      />

      <main>
        <Hero onApplyClick={() => openApplyForCourse(null)} />
        <FeatureCards />
        <About />
        <Statistics />
        <Courses onSelectCourse={(course) => openApplyForCourse(course)} />
      </main>

      <Footer />

      {/* Search Modal */}
      {searchOpen && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Search courses"
          onClick={() => setSearchOpen(false)}
        >
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Search Eduka Courses</h3>
              <button
                type="button"
                className="modal-close"
                aria-label="Close search"
                onClick={() => setSearchOpen(false)}
              >
                <X size={20} />
              </button>
            </div>
            <div className="search-input-wrap">
              <Search size={18} />
              <input
                type="text"
                placeholder="Search by course or category (e.g. Drama, Design)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                autoFocus
              />
            </div>
            <ul className="search-results-list">
              {filteredCourses.length > 0 ? (
                filteredCourses.map((course) => (
                  <li key={course.id}>
                    <a
                      href="#courses"
                      onClick={() => {
                        setSearchOpen(false);
                        setSearchQuery('');
                      }}
                    >
                      <span>{course.title}</span>
                      <span className="search-result-badge">{course.category}</span>
                    </a>
                  </li>
                ))
              ) : (
                <li className="search-empty">No matching courses found.</li>
              )}
            </ul>
          </div>
        </div>
      )}

      {/* Apply / Admission Modal */}
      {applyModalOpen && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Apply for admission"
          onClick={() => setApplyModalOpen(false)}
        >
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>
                {selectedCourse
                  ? `Apply: ${selectedCourse.title}`
                  : 'Apply For Admission'}
              </h3>
              <button
                type="button"
                className="modal-close"
                aria-label="Close modal"
                onClick={() => setApplyModalOpen(false)}
              >
                <X size={20} />
              </button>
            </div>

            {applySubmitted ? (
              <div className="apply-success">
                <CheckCircle2 size={44} className="apply-success-icon" />
                <h4>Application Received!</h4>
                <p>
                  Thank you for applying to Eduka. Our admissions team will
                  contact you shortly.
                </p>
                <button
                  type="button"
                  className="theme-btn"
                  onClick={() => setApplyModalOpen(false)}
                >
                  Close
                </button>
              </div>
            ) : (
              <form className="apply-form" onSubmit={handleApplySubmit}>
                <label>
                  <span>Full Name</span>
                  <input
                    type="text"
                    placeholder="Enter your full name"
                    value={applicantName}
                    onChange={(e) => setApplicantName(e.target.value)}
                    required
                  />
                </label>
                <label>
                  <span>Email Address</span>
                  <input
                    type="email"
                    placeholder="Enter your email"
                    value={applicantEmail}
                    onChange={(e) => setApplicantEmail(e.target.value)}
                    required
                  />
                </label>
                <label>
                  <span>Program</span>
                  <select
                    defaultValue={selectedCourse ? selectedCourse.title : 'Acting And Drama'}
                  >
                    {COURSES_DATA.map((c) => (
                      <option key={c.id} value={c.title}>
                        {c.title} ({c.category}) - {c.price}
                      </option>
                    ))}
                  </select>
                </label>
                <button type="submit" className="theme-btn apply-submit-btn">
                  Submit Application
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
