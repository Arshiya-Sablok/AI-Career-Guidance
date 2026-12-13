import React from 'react';
import { useSelector } from 'react-redux';
import { Award, CheckCircle, Lock, Sparkles, Brain, Code2, Target, BookOpen, Star } from 'lucide-react';

export default function AchievementsPage() {
  const { aptitude, technical } = useSelector((state) => state.assessment);
  const { targetCareer, roadmapMilestones, courses } = useSelector((state) => state.career);

  const completedMilestones = roadmapMilestones.filter((m) => m.completed).length;
  const enrolledCourses = courses.filter((c) => c.enrolled).length;

  const badges = [
    {
      id: "b1",
      title: "Cognitive Pioneer",
      description: "Complete your first Aptitude Assessment.",
      icon: <Brain size={24} />,
      unlocked: aptitude.score !== null,
      progress: aptitude.score !== null ? "Completed" : "Not yet attempted"
    },
    {
      id: "b2",
      title: "Domain Specialist",
      description: `Complete the ${technical.courseKey || "Stream"} Technical Assessment.`,
      icon: <Code2 size={24} />,
      unlocked: technical.score !== null,
      progress: technical.score !== null ? "Completed" : "Not yet attempted"
    },
    {
      id: "b3",
      title: "High Honor Roll",
      description: "Achieve an 80% or higher score on any assessment.",
      icon: <Star size={24} />,
      unlocked: (aptitude.score && aptitude.score >= 80) || (technical.score && technical.score >= 80),
      progress: (aptitude.score && aptitude.score >= 80) || (technical.score && technical.score >= 80) ? "Unlocked" : "Score ≥ 80% required"
    },
    {
      id: "b4",
      title: "Strategic Visionary",
      description: "Set and commit to a target career pathway.",
      icon: <Target size={24} />,
      unlocked: Boolean(targetCareer),
      progress: targetCareer ? `Target: ${targetCareer}` : "Select target career"
    },
    {
      id: "b5",
      title: "Milestone Conqueror",
      description: "Complete at least 3 career roadmap milestones.",
      icon: <Award size={24} />,
      unlocked: completedMilestones >= 3,
      progress: `${completedMilestones} of 3 completed`
    },
    {
      id: "b6",
      title: "Dedicated Scholar",
      description: "Enroll in and actively study at least 2 courses.",
      icon: <BookOpen size={24} />,
      unlocked: enrolledCourses >= 2,
      progress: `${enrolledCourses} of 2 enrolled`
    }
  ];

  const unlockedCount = badges.filter((b) => b.unlocked).length;

  return (
    <div>
      <div style={{ marginBottom: 32 }}>
        <span className="card-top-label">MILESTONES & RECOGNITION</span>
        <h2 style={{ fontSize: '2.2rem', color: 'var(--text-heading)', marginBottom: 8 }}>
          Achievements & Badges
        </h2>
        <p style={{ color: 'var(--text-secondary)', maxWidth: 650 }}>
          Earn badges as you benchmark your skills, complete assessments, and advance through your personalized learning roadmap.
        </p>
      </div>

      {/* Summary Box */}
      <div className="content-card" style={{ marginBottom: 28, padding: 24, display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16 }}>
        <div>
          <span className="card-top-label">BADGES UNLOCKED</span>
          <h3 style={{ fontSize: '1.4rem' }}>{unlockedCount} of {badges.length} Badges Earned</h3>
        </div>
        <div className="progress-track" style={{ width: 200, height: 8, margin: 0 }}>
          <div className="progress-bar-fill" style={{ width: `${Math.round((unlockedCount / badges.length) * 100)}%` }} />
        </div>
      </div>

      {/* Badges Grid */}
      <div className="card-grid-3">
        {badges.map((badge) => (
          <div
            key={badge.id}
            className="content-card"
            style={{
              opacity: badge.unlocked ? 1 : 0.65,
              border: badge.unlocked ? '1.5px solid var(--border-accent)' : '1px dashed var(--border-light)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
              padding: 28
            }}
          >
            <div
              style={{
                width: 60,
                height: 60,
                borderRadius: '50%',
                backgroundColor: badge.unlocked ? 'var(--bg-accent)' : 'var(--bg-primary)',
                color: badge.unlocked ? 'var(--text-inverse)' : 'var(--text-muted)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: 16
              }}
            >
              {badge.unlocked ? badge.icon : <Lock size={22} />}
            </div>

            <h3 style={{ fontSize: '1.2rem', color: 'var(--text-heading)', marginBottom: 6 }}>
              {badge.title}
            </h3>

            <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: 16, flex: 1 }}>
              {badge.description}
            </p>

            <span className={`badge ${badge.unlocked ? 'badge-success' : 'badge-primary'}`}>
              {badge.progress}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
