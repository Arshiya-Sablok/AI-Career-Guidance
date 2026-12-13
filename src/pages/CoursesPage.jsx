import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { toggleCourseEnrollment } from '../store/slices/careerSlice';
import { BookOpen, Clock, Star, CheckCircle, ArrowRight, Check } from 'lucide-react';

export default function CoursesPage() {
  const dispatch = useDispatch();
  const { courses } = useSelector((state) => state.career);
  const [selectedFilter, setSelectedFilter] = useState("All");

  const categories = ["All", "Foundation", "Computer Science", "Artificial Intelligence", "Software Engineering", "Hardware & Electronics", "Mechanical Engineering", "Civil Engineering"];

  const filteredCourses = selectedFilter === "All"
    ? courses
    : courses.filter((c) => c.category === selectedFilter);

  return (
    <div>
      <div style={{ marginBottom: 32 }}>
        <span className="card-top-label">LEARNING PATH</span>
        <h2 style={{ fontSize: '2.2rem', color: 'var(--text-heading)', marginBottom: 8 }}>
          Recommended Courses
        </h2>
        <p style={{ color: 'var(--text-secondary)', maxWidth: 640 }}>
          Courses curated according to your degree specialization and prioritized technical skill gaps.
        </p>
      </div>

      {/* Filter Chips */}
      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 28 }}>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedFilter(cat)}
            className={`btn ${selectedFilter === cat ? 'btn-primary' : 'btn-secondary'}`}
            style={{ padding: '8px 16px', fontSize: '0.82rem', borderRadius: 'var(--radius-full)' }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Courses Grid */}
      <div className="card-grid-3">
        {filteredCourses.map((course) => (
          <div key={course.id} className="content-card" style={{ display: 'flex', flexDirection: 'column' }}>
            <div className="card-top" style={{ marginBottom: 12 }}>
              <span className="badge badge-primary">{course.category}</span>
              <div style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: '0.8rem', color: 'var(--color-warning)', fontWeight: 700 }}>
                <Star size={14} fill="currentColor" /> {course.rating}
              </div>
            </div>

            <h3 style={{ fontSize: '1.25rem', marginBottom: 10, minHeight: 52 }}>
              {course.title}
            </h3>

            <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: 16, flex: 1, lineHeight: 1.5 }}>
              {course.description}
            </p>

            {/* Course Meta Info */}
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              background: 'var(--bg-primary)',
              padding: '8px 12px',
              borderRadius: 'var(--radius-sm)',
              fontSize: '0.78rem',
              color: 'var(--text-muted)',
              marginBottom: 16
            }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <Clock size={13} /> {course.duration}
              </span>
              <span>{course.lessonsCount} Lessons</span>
              <span>{course.level}</span>
            </div>

            {/* Tags */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 18 }}>
              {course.tags.map((tag, idx) => (
                <span
                  key={idx}
                  style={{
                    background: 'var(--bg-pill)',
                    color: 'var(--text-heading)',
                    fontSize: '0.72rem',
                    padding: '3px 8px',
                    borderRadius: 'var(--radius-full)',
                    fontWeight: 600
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Progress if Enrolled */}
            {course.enrolled && (
              <div style={{ marginBottom: 14 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: 4 }}>
                  <span>Course Progress</span>
                  <span>{course.progress}%</span>
                </div>
                <div className="progress-track" style={{ height: 6, margin: 0 }}>
                  <div className="progress-bar-fill" style={{ width: `${course.progress}%` }} />
                </div>
              </div>
            )}

            {/* CTA Button */}
            <button
              onClick={() => dispatch(toggleCourseEnrollment(course.id))}
              className={`btn ${course.enrolled ? 'btn-secondary' : 'btn-primary'}`}
              style={{ width: '100%', marginTop: 'auto' }}
            >
              {course.enrolled ? (
                <>
                  <Check size={16} color="var(--color-success)" /> Enrolled (Continue)
                </>
              ) : (
                <>
                  Enroll in Course <ArrowRight size={16} />
                </>
              )}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
