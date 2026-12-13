import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { toggleRoadmapStep } from '../store/slices/careerSlice';
import {
  GraduationCap,
  Brain,
  Code2,
  Target,
  ArrowRight,
  CheckCircle2,
  Circle,
  Sparkles,
  BookOpen,
  BarChart3,
  FileText,
  Download,
  Briefcase,
  Compass,
  Building2,
  ClipboardList,
  CalendarCheck,
  MessageSquare
} from 'lucide-react';

export default function DashboardPage() {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { aptitude, technical } = useSelector((state) => state.assessment);
  const { targetCareer, careerDetails, roadmapMilestones, readinessPercentage } = useSelector((state) => state.career);

  const completedMilestones = roadmapMilestones.filter((m) => m.completed).length;
  const totalMilestones = roadmapMilestones.length;
  const milestoneProgress = Math.round((completedMilestones / (totalMilestones || 1)) * 100);

  const handleExportData = () => {
    const data = {
      profile: user,
      aptitudeScore: aptitude.score,
      technicalScore: technical.score,
      technicalCourse: technical.courseKey,
      targetCareer,
      roadmapProgress: roadmapMilestones,
      exportedAt: new Date().toISOString()
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `FuturePath_Student_Data.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div>
      {/* INTRO HERO BANNER */}
      <section className="dashboard-hero-banner">
        <div>
          <span className="card-top-label" style={{ color: '#ddd6fe' }}>WELCOME BACK</span>
          <h2>Welcome back, {user?.name || "Student"}!</h2>
          <p>
            Track your skill benchmarks, work through your learning milestones, and prepare for top industry roles.
          </p>
        </div>
        <Link to="/assessments" className="btn btn-secondary" style={{ color: '#5b21b6', whiteSpace: 'nowrap', fontWeight: 700 }}>
          Take Assessment <ArrowRight size={16} />
        </Link>
      </section>

      {/* 4 PRIMARY METRIC CARDS */}
      <div className="card-grid-4">
        {/* Course Card */}
        <div className="content-card">
          <div className="card-top">
            <div>
              <span className="card-top-label">ACADEMIC PROFILE</span>
              <h3>My Course</h3>
            </div>
            <div className="card-icon-bubble">
              <GraduationCap size={20} />
            </div>
          </div>
          <p style={{ fontWeight: 600, color: 'var(--text-heading)', fontSize: '0.95rem', minHeight: 44 }}>
            {user?.degree || "B.Tech Computer Science"}
          </p>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            background: 'var(--bg-primary)',
            padding: '8px 12px',
            borderRadius: 'var(--radius-sm)',
            fontSize: '0.78rem',
            color: 'var(--text-muted)',
            marginBottom: 14
          }}>
            <span>Year {user?.year || "1"}</span>
            <span>Semester {user?.semester || "1"}</span>
            <span>{user?.course || "CSE"}</span>
          </div>
          <Link to="/profile" style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-heading)', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
            View Full Profile →
          </Link>
        </div>

        {/* Aptitude Assessment Card */}
        <div className="content-card">
          <div className="card-top">
            <div>
              <span className="card-top-label">ASSESSMENT</span>
              <h3>Aptitude Score</h3>
            </div>
            <div className="card-icon-bubble">
              <Brain size={20} />
            </div>
          </div>
          <div className="big-stat-display">
            <strong>{aptitude.score !== null ? `${aptitude.score}%` : '—'}</strong>
            {aptitude.score !== null && <span>/ 100</span>}
          </div>
          <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginBottom: 16 }}>
            {aptitude.score !== null
              ? `Score: ${aptitude.score}% (${aptitude.totalQuestions - aptitude.wrongQuestions.length}/${aptitude.totalQuestions} correct)`
              : 'Benchmark your logical & quantitative skills'}
          </p>
          <Link
            to={aptitude.score !== null ? "/assessments/aptitude/result" : "/assessments/aptitude"}
            style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-heading)', display: 'inline-flex', alignItems: 'center', gap: 4 }}
          >
            {aptitude.score !== null ? 'View Full Analysis →' : 'Start Aptitude Test →'}
          </Link>
        </div>

        {/* Technical Assessment Card */}
        <div className="content-card">
          <div className="card-top">
            <div>
              <span className="card-top-label">TECHNICAL</span>
              <h3>{technical.courseKey || user?.course || "CSE"} Test</h3>
            </div>
            <div className="card-icon-bubble">
              <Code2 size={20} />
            </div>
          </div>
          <div className="big-stat-display">
            <strong>{technical.score !== null ? `${technical.score}%` : '—'}</strong>
            {technical.score !== null && <span>/ 100</span>}
          </div>
          <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginBottom: 16 }}>
            {technical.score !== null
              ? `Specialization: ${technical.courseKey} (${technical.totalQuestions - technical.wrongQuestions.length}/${technical.totalQuestions} correct)`
              : `Domain test for ${user?.course || "CSE"} discipline`}
          </p>
          <Link
            to={technical.score !== null ? "/assessments/technical/result" : "/assessments/technical"}
            style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-heading)', display: 'inline-flex', alignItems: 'center', gap: 4 }}
          >
            {technical.score !== null ? 'View Technical Report →' : 'Start Technical Test →'}
          </Link>
        </div>

        {/* Target Career Card */}
        <div className="content-card">
          <div className="card-top">
            <div>
              <span className="card-top-label">TARGET CAREER</span>
              <h3>Career Readiness</h3>
            </div>
            <div className="card-icon-bubble">
              <Target size={20} />
            </div>
          </div>
          <div className="big-stat-display">
            <strong>{readinessPercentage}%</strong>
            <span className="badge badge-success" style={{ marginLeft: 6 }}>Active</span>
          </div>
          <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', fontWeight: 600, marginBottom: 16 }}>
            {targetCareer}
          </p>
          <Link to="/roadmap" style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-heading)', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
            Explore Roadmap →
          </Link>
        </div>
      </div>

      {/* 5 FRESH INNOVATIONS & CAREER ACCELERATORS */}
      <div style={{ marginBottom: 28, marginTop: 10 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
          <div>
            <span className="card-top-label" style={{ color: 'var(--bg-accent)' }}>NEW INNOVATIONS</span>
            <h3 style={{ margin: '2px 0 0', fontSize: '1.25rem', color: 'var(--text-heading)' }}>
              AI Career Accelerators & Advanced Tools
            </h3>
          </div>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            Beyond the usual dashboard & aptitude tests 🚀
          </span>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 14 }}>
          {/* Feature 1 */}
          <Link
            to="/career-reality-checker"
            className="content-card"
            style={{
              textDecoration: 'none',
              padding: 16,
              transition: 'transform 0.15s ease, box-shadow 0.15s ease',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between'
            }}
          >
            <div>
              <div style={{
                width: 38,
                height: 38,
                borderRadius: 'var(--radius-sm)',
                background: 'var(--bg-accent-subtle)',
                color: 'var(--bg-accent)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: 10
              }}>
                <Compass size={20} />
              </div>
              <h4 style={{ margin: '0 0 4px', fontSize: '0.95rem', color: 'var(--text-heading)' }}>
                Career Reality Checker
              </h4>
              <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                Day-in-the-life schedules, myths vs reality, and 90-day role expectations.
              </p>
            </div>
            <span style={{ marginTop: 12, fontSize: '0.75rem', fontWeight: 700, color: 'var(--bg-accent)', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
              Check Reality →
            </span>
          </Link>

          {/* Feature 2 */}
          <Link
            to="/github-analyzer"
            className="content-card"
            style={{
              textDecoration: 'none',
              padding: 16,
              transition: 'transform 0.15s ease, box-shadow 0.15s ease',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between'
            }}
          >
            <div>
              <div style={{
                width: 38,
                height: 38,
                borderRadius: 'var(--radius-sm)',
                background: '#dcfce7',
                color: '#15803d',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: 10
              }}>
                <Code2 size={20} />
              </div>
              <h4 style={{ margin: '0 0 4px', fontSize: '0.95rem', color: 'var(--text-heading)' }}>
                GitHub Project Analyzer
              </h4>
              <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                Audit your code repos, tech stack, documentation health, and portfolio gaps.
              </p>
            </div>
            <span style={{ marginTop: 12, fontSize: '0.75rem', fontWeight: 700, color: '#15803d', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
              Audit Repository →
            </span>
          </Link>

          {/* Feature 3 */}
          <Link
            to="/what-if-simulator"
            className="content-card"
            style={{
              textDecoration: 'none',
              padding: 16,
              transition: 'transform 0.15s ease, box-shadow 0.15s ease',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between'
            }}
          >
            <div>
              <div style={{
                width: 38,
                height: 38,
                borderRadius: 'var(--radius-sm)',
                background: '#fef3c7',
                color: '#b45309',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: 10
              }}>
                <Sparkles size={20} />
              </div>
              <h4 style={{ margin: '0 0 4px', fontSize: '0.95rem', color: 'var(--text-heading)' }}>
                Career What-If Simulator
              </h4>
              <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                "What if I learn Python & SQL?" Explore transferable skills and newly unlocked roles.
              </p>
            </div>
            <span style={{ marginTop: 12, fontSize: '0.75rem', fontWeight: 700, color: '#b45309', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
              Run Simulation →
            </span>
          </Link>

          {/* Feature 4 */}
          <Link
            to="/weakness-detector"
            className="content-card"
            style={{
              textDecoration: 'none',
              padding: 16,
              transition: 'transform 0.15s ease, box-shadow 0.15s ease',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between'
            }}
          >
            <div>
              <div style={{
                width: 38,
                height: 38,
                borderRadius: 'var(--radius-sm)',
                background: '#fee2e2',
                color: '#b91c1c',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: 10
              }}>
                <Brain size={20} />
              </div>
              <h4 style={{ margin: '0 0 4px', fontSize: '0.95rem', color: 'var(--text-heading)' }}>
                Weakness Detector
              </h4>
              <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                Diagnose exact sub-topics where you lose marks and take targeted micro-drills.
              </p>
            </div>
            <span style={{ marginTop: 12, fontSize: '0.75rem', fontWeight: 700, color: '#b91c1c', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
              Detect Blind Spots →
            </span>
          </Link>

          {/* Feature 5 */}
          <Link
            to="/company-prep"
            className="content-card"
            style={{
              textDecoration: 'none',
              padding: 16,
              transition: 'transform 0.15s ease, box-shadow 0.15s ease',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between'
            }}
          >
            <div>
              <div style={{
                width: 38,
                height: 38,
                borderRadius: 'var(--radius-sm)',
                background: 'var(--bg-accent-subtle)',
                color: 'var(--bg-accent)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: 10
              }}>
                <Building2 size={20} />
              </div>
              <h4 style={{ margin: '0 0 4px', fontSize: '0.95rem', color: 'var(--text-heading)' }}>
                Company Placement Prep
              </h4>
              <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                Verified recruitment rounds, technical Q&As, and timed mock tests for TCS, Infosys, Amazon.
              </p>
            </div>
            <span style={{ marginTop: 12, fontSize: '0.75rem', fontWeight: 700, color: 'var(--bg-accent)', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
              Prepare by Company →
            </span>
          </Link>

          {/* Feature 6: Placement Tracker */}
          <Link
            to="/placement-tracker"
            className="content-card"
            style={{
              textDecoration: 'none',
              padding: 16,
              transition: 'transform 0.15s ease, box-shadow 0.15s ease',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between'
            }}
          >
            <div>
              <div style={{
                width: 38,
                height: 38,
                borderRadius: 'var(--radius-sm)',
                background: '#dbeafe',
                color: '#1d4ed8',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: 10
              }}>
                <ClipboardList size={20} />
              </div>
              <h4 style={{ margin: '0 0 4px', fontSize: '0.95rem', color: 'var(--text-heading)' }}>
                Placement Tracker
              </h4>
              <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                Track campus drives, OAs, interview rounds, deadlines, and offers in one pipeline.
              </p>
            </div>
            <span style={{ marginTop: 12, fontSize: '0.75rem', fontWeight: 700, color: '#1d4ed8', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
              Manage Opportunities →
            </span>
          </Link>

          {/* Feature 7: Study Planner */}
          <Link
            to="/study-planner"
            className="content-card"
            style={{
              textDecoration: 'none',
              padding: 16,
              transition: 'transform 0.15s ease, box-shadow 0.15s ease',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between'
            }}
          >
            <div>
              <div style={{
                width: 38,
                height: 38,
                borderRadius: 'var(--radius-sm)',
                background: '#dcfce7',
                color: '#15803d',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: 10
              }}>
                <CalendarCheck size={20} />
              </div>
              <h4 style={{ margin: '0 0 4px', fontSize: '0.95rem', color: 'var(--text-heading)' }}>
                Study Planner
              </h4>
              <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                Schedule daily study sessions, set priorities, and stay consistent with learning goals.
              </p>
            </div>
            <span style={{ marginTop: 12, fontSize: '0.75rem', fontWeight: 700, color: '#15803d', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
              Plan Studies →
            </span>
          </Link>

          {/* Feature 8: AI Mock Interview */}
          <Link
            to="/mock-interview"
            className="content-card"
            style={{
              textDecoration: 'none',
              padding: 16,
              transition: 'transform 0.15s ease, box-shadow 0.15s ease',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between'
            }}
          >
            <div>
              <div style={{
                width: 38,
                height: 38,
                borderRadius: 'var(--radius-sm)',
                background: '#ede9fe',
                color: '#6d28d9',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: 10
              }}>
                <MessageSquare size={20} />
              </div>
              <h4 style={{ margin: '0 0 4px', fontSize: '0.95rem', color: 'var(--text-heading)' }}>
                AI Mock Interview
              </h4>
              <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                Practice technical & HR interview rounds tailored to your target role and difficulty.
              </p>
            </div>
            <span style={{ marginTop: 12, fontSize: '0.75rem', fontWeight: 700, color: '#6d28d9', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
              Start Mock Interview →
            </span>
          </Link>
        </div>
      </div>

      {/* LOWER SECTION: ROADMAP & QUICK ACTIONS */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 0.6fr', gap: 20 }}>
        {/* Interactive Roadmap Tracker */}
        <div className="content-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
            <div>
              <span className="card-top-label">CAREER ROADMAP</span>
              <h3>{targetCareer} Milestones</h3>
            </div>
            <Link to="/roadmap" className="btn btn-secondary" style={{ padding: '6px 14px', fontSize: '0.8rem' }}>
              Full Roadmap <ArrowRight size={14} />
            </Link>
          </div>

          <div style={{ marginBottom: 20 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 6 }}>
              <span>Phase Progress</span>
              <strong>{completedMilestones} of {totalMilestones} Completed ({milestoneProgress}%)</strong>
            </div>
            <div className="progress-track" style={{ height: 8, margin: 0 }}>
              <div className="progress-bar-fill" style={{ width: `${milestoneProgress}%` }} />
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {roadmapMilestones.map((step) => (
              <div
                key={step.id}
                onClick={() => dispatch(toggleRoadmapStep(step.id))}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  padding: '12px 16px',
                  borderRadius: 'var(--radius-sm)',
                  backgroundColor: step.completed ? 'var(--bg-pill)' : 'var(--bg-primary)',
                  border: '1px solid var(--border-light)',
                  cursor: 'pointer',
                  transition: 'background 0.2s'
                }}
              >
                {step.completed ? (
                  <CheckCircle2 size={20} color="var(--color-success)" style={{ flexShrink: 0 }} />
                ) : (
                  <Circle size={20} color="var(--text-muted)" style={{ flexShrink: 0 }} />
                )}
                <div style={{ flex: 1 }}>
                  <strong style={{
                    fontSize: '0.88rem',
                    color: 'var(--text-heading)',
                    textDecoration: step.completed ? 'line-through' : 'none',
                    opacity: step.completed ? 0.8 : 1
                  }}>
                    {step.title}
                  </strong>
                  <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Tools & Shortcuts */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="content-card">
            <span className="card-top-label">QUICK SHORTCUTS</span>
            <h3 style={{ marginBottom: 16 }}>Recommended Actions</h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <Link
                to="/assessments/aptitude"
                className="btn btn-secondary"
                style={{ justifyContent: 'flex-start', padding: '12px 14px' }}
              >
                <Brain size={18} color="var(--text-heading)" />
                <span>Retake Aptitude Assessment</span>
              </Link>

              <Link
                to="/assessments/technical"
                className="btn btn-secondary"
                style={{ justifyContent: 'flex-start', padding: '12px 14px' }}
              >
                <Code2 size={18} color="var(--text-heading)" />
                <span>Retake Technical Assessment</span>
              </Link>

              <Link
                to="/courses"
                className="btn btn-secondary"
                style={{ justifyContent: 'flex-start', padding: '12px 14px' }}
              >
                <BookOpen size={18} color="var(--text-heading)" />
                <span>Explore Enrolled Courses</span>
              </Link>

              <Link
                to="/placements"
                className="btn btn-secondary"
                style={{ justifyContent: 'flex-start', padding: '12px 14px' }}
              >
                <Building2 size={18} color="var(--text-heading)" />
                <span>Apply to Placement Drives</span>
              </Link>

              <Link
                to="/placement-tracker"
                className="btn btn-secondary"
                style={{ justifyContent: 'flex-start', padding: '12px 14px' }}
              >
                <ClipboardList size={18} color="var(--text-heading)" />
                <span>Open Placement Tracker</span>
              </Link>

              <Link
                to="/internships"
                className="btn btn-secondary"
                style={{ justifyContent: 'flex-start', padding: '12px 14px' }}
              >
                <Briefcase size={18} color="var(--text-heading)" />
                <span>Apply for Internships (Unstop)</span>
              </Link>

              <Link
                to="/skill-gap"
                className="btn btn-secondary"
                style={{ justifyContent: 'flex-start', padding: '12px 14px' }}
              >
                <BarChart3 size={18} color="var(--text-heading)" />
                <span>Run Skill Gap Audit</span>
              </Link>

              <Link
                to="/resume-builder"
                className="btn btn-secondary"
                style={{ justifyContent: 'flex-start', padding: '12px 14px' }}
              >
                <FileText size={18} color="var(--text-heading)" />
                <span>Build ATS Student Resume</span>
              </Link>

              <button
                onClick={handleExportData}
                className="btn btn-outline"
                style={{ justifyContent: 'flex-start', padding: '12px 14px', marginTop: 4 }}
              >
                <Download size={18} />
                <span>Export FuturePath Data (JSON)</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
