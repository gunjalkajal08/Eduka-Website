import React from 'react';
import { BookOpen, GraduationCap, Users, Trophy } from 'lucide-react';
import statsBg from '../assets/images/stats-bg.jpg';
import './Statistics.css';

const STATS = [
  {
    id: 'courses',
    value: '500+',
    label: 'Total Courses',
    Icon: BookOpen,
  },
  {
    id: 'students',
    value: '1900+',
    label: 'Our Students',
    Icon: GraduationCap,
  },
  {
    id: 'lecturers',
    value: '750+',
    label: 'Skilled Lecturers',
    Icon: Users,
  },
  {
    id: 'awards',
    value: '30+',
    label: 'Win Awards',
    Icon: Trophy,
  },
];

export default function Statistics() {
  return (
    <section
      id="stats"
      className="stats-section"
      style={{ backgroundImage: `url(${statsBg})` }}
    >
      <div className="stats-overlay" />
      <div className="container stats-container">
        <div className="stats-grid">
          {STATS.map(({ id, value, label, Icon }) => (
            <div key={id} className="stat-item">
              <div className="stat-icon-badge">
                <Icon size={34} strokeWidth={1.9} />
              </div>
              <div className="stat-number">{value}</div>
              <div className="stat-label">+ {label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
