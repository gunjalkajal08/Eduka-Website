import React from 'react';
import {
  BookOpenCheck,
  Bookmark,
  BookOpen,
  Star,
  Users,
  Clock,
} from 'lucide-react';
import courseImg1 from '../assets/images/course-1.jpg';
import courseImg2 from '../assets/images/course-2.jpg';
import courseImg3 from '../assets/images/course-3.jpg';
import './Courses.css';

export const COURSES_DATA = [
  {
    id: 1,
    category: 'Drama',
    title: 'Acting And Drama',
    image: courseImg1,
    lessons: '10 Lessons',
    rating: '4.0',
    stars: 4,
    description:
      'There are many variations of passages orem psum available but the majority have suffer alteration in some repeat injected.',
    seats: '75 Seats',
    duration: '04 Years',
    price: '$750',
  },
  {
    id: 2,
    category: 'Design',
    title: 'Art And Design',
    image: courseImg2,
    lessons: '10 Lessons',
    rating: '4.0',
    stars: 4,
    description:
      'There are many variations of passages orem psum available but the majority have suffer alteration in some repeat injected.',
    seats: '75 Seats',
    duration: '04 Years',
    price: '$750',
  },
  {
    id: 3,
    category: 'Science',
    title: 'Biology And Conservation',
    image: courseImg3,
    lessons: '10 Lessons',
    rating: '4.0',
    stars: 4,
    description:
      'There are many variations of passages orem psum available but the majority have suffer alteration in some repeat injected.',
    seats: '75 Seats',
    duration: '04 Years',
    price: '$750',
  },
];

export default function Courses({ onSelectCourse }) {
  return (
    <section id="courses" className="courses-section">
      <div className="container">
        <div className="courses-header">
          <div className="site-title-tagline">
            <BookOpenCheck size={16} strokeWidth={2.2} />
            <span>Our Courses</span>
          </div>

          <h2 className="site-heading">
            Let&apos;s Check Our <span>Courses</span>
          </h2>

          <p className="courses-subtitle">
            It is a long established fact that a reader will be distracted by the
            readable content of a page when looking at its layout.
          </p>
        </div>

        <div className="courses-grid">
          {COURSES_DATA.map((course) => (
            <article key={course.id} className="course-card">
              <div className="course-img-wrap">
                <img
                  src={course.image}
                  alt={course.title}
                  className="course-img"
                />
                <span className="course-category-tag">
                  <Bookmark size={12} strokeWidth={2.3} />
                  <span>{course.category}</span>
                </span>
              </div>

              <div className="course-meta-top">
                <span className="course-lessons">
                  <BookOpen size={14} className="meta-orange-icon" />
                  <span>{course.lessons}</span>
                </span>

                <span className="course-rating" aria-label={`Rated ${course.rating} out of 5`}>
                  {[1, 2, 3, 4, 5].map((starIdx) => (
                    <Star
                      key={starIdx}
                      size={13}
                      className={
                        starIdx <= course.stars ? 'star-filled' : 'star-empty'
                      }
                      fill={starIdx <= course.stars ? '#FDA31B' : 'none'}
                    />
                  ))}
                  <span className="rating-text">({course.rating})</span>
                </span>
              </div>

              <h3 className="course-title">
                <a
                  href="#courses"
                  onClick={(e) => {
                    e.preventDefault();
                    if (onSelectCourse) onSelectCourse(course);
                  }}
                >
                  {course.title}
                </a>
              </h3>

              <p className="course-desc">{course.description}</p>

              <div className="course-footer">
                <div className="course-footer-stats">
                  <span>
                    <Users size={14} className="meta-orange-icon" />
                    {course.seats}
                  </span>
                  <span>
                    <Clock size={14} className="meta-orange-icon" />
                    {course.duration}
                  </span>
                </div>

                <button
                  type="button"
                  className="course-price-pill"
                  onClick={() => onSelectCourse && onSelectCourse(course)}
                >
                  {course.price}
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
