import React from 'react';
import { GraduationCap, Users, BookOpen, BadgeDollarSign } from 'lucide-react';
import './FeatureCards.css';

const FEATURES = [
  {
    id: '01',
    title: 'Scholarship Facility',
    description: 'It is a long established fact that a reader will be distracted.',
    Icon: GraduationCap,
  },
  {
    id: '02',
    title: 'Skilled Lecturers',
    description: 'It is a long established fact that a reader will be distracted.',
    Icon: Users,
  },
  {
    id: '03',
    title: 'Book Library Facility',
    description: 'It is a long established fact that a reader will be distracted.',
    Icon: BookOpen,
  },
  {
    id: '04',
    title: 'Affordable Price',
    description: 'It is a long established fact that a reader will be distracted.',
    Icon: BadgeDollarSign,
  },
];

export default function FeatureCards() {
  return (
    <section id="features" className="feature-section">
      <div className="container">
        <div className="feature-cards-wrapper">
          <div className="feature-grid">
            {FEATURES.map(({ id, title, description, Icon }) => (
              <article key={id} className="feature-card">
                <div className="feature-card-top">
                  <div className="feature-icon-circle">
                    <Icon size={30} strokeWidth={1.8} />
                  </div>
                  <span className="feature-number">{id}</span>
                </div>
                <h3 className="feature-title">{title}</h3>
                <p className="feature-desc">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
