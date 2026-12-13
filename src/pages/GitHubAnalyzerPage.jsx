import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { sampleProjects, auditRepositoryData, getRecommendedProjectsForCareer } from '../data/githubAnalyzerData';
import {
  Github,
  Search,
  Star,
  GitFork,
  CheckCircle2,
  XCircle,
  AlertCircle,
  FileText,
  Code2,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  TrendingUp,
  ExternalLink,
  History,
  Layers,
  Award
} from 'lucide-react';

export default function GitHubAnalyzerPage() {
  const { targetCareer } = useSelector((state) => state.career);
  
  const [repoInput, setRepoInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState(null);
  const [activeAnalysis, setActiveAnalysis] = useState(null);
  
  // Stored analysis history
  const [analysisHistory, setAnalysisHistory] = useState(() => {
    try {
      const saved = localStorage.getItem('github_analysis_history');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });

  // Run initial sample analysis on load
  useEffect(() => {
    if (!activeAnalysis && sampleProjects.length > 0) {
      loadSampleProject(sampleProjects[0]);
    }
  }, []);

  const loadSampleProject = (sample) => {
    setLoading(true);
    setErrorMsg(null);
    setRepoInput(sample.fullName);

    setTimeout(() => {
      const audit = auditRepositoryData({
        repoName: sample.name,
        description: sample.description,
        stars: sample.stars,
        languages: sample.languages,
        readmeContent: sample.readmeContent,
        topics: sample.topics
      });

      const result = {
        name: sample.name,
        fullName: sample.fullName,
        description: sample.description,
        stars: sample.stars,
        forks: sample.forks,
        license: sample.license,
        topics: sample.topics,
        htmlUrl: `https://github.com/${sample.fullName}`,
        audit
      };

      setActiveAnalysis(result);
      saveToHistory(result);
      setLoading(false);
    }, 400);
  };

  const saveToHistory = (result) => {
    try {
      const existing = analysisHistory.filter(h => h.fullName !== result.fullName);
      const updated = [
        {
          fullName: result.fullName,
          docScore: result.audit.docScore,
          topCareer: result.audit.careerAlignments[0]?.career,
          analyzedAt: new Date().toLocaleDateString()
        },
        ...existing
      ].slice(0, 6);
      setAnalysisHistory(updated);
      localStorage.setItem('github_analysis_history', JSON.stringify(updated));
    } catch (e) {}
  };

  const handleAnalyze = async (e) => {
    if (e) e.preventDefault();
    if (!repoInput.trim()) return;

    // Parse owner/repo from URL or string
    let cleaned = repoInput.trim().replace(/^https?:\/\/github\.com\//, '').replace(/\/$/, '');
    const parts = cleaned.split('/');

    if (parts.length < 2) {
      setErrorMsg("Please enter a valid format: 'owner/repo' or 'https://github.com/owner/repo'");
      return;
    }

    const owner = parts[0];
    const repo = parts[1];
    setLoading(true);
    setErrorMsg(null);

    // Check if input matches one of our sample projects
    const sampleMatch = sampleProjects.find(s => s.fullName.toLowerCase() === `${owner}/${repo}`.toLowerCase());
    if (sampleMatch) {
      loadSampleProject(sampleMatch);
      return;
    }

    try {
      // 1. Fetch Repository Info from GitHub public API
      const repoRes = await fetch(`https://api.github.com/repos/${owner}/${repo}`);
      if (!repoRes.ok) {
        if (repoRes.status === 404) {
          throw new Error(`Repository "${owner}/${repo}" not found or is private.`);
        } else if (repoRes.status === 403) {
          throw new Error("GitHub API rate limit reached. Try using one of our demo preloaded repositories!");
        } else {
          throw new Error(`GitHub API error: ${repoRes.statusText}`);
        }
      }
      const repoData = await repoRes.json();

      // 2. Fetch Languages
      let languages = {};
      try {
        const langRes = await fetch(`https://api.github.com/repos/${owner}/${repo}/languages`);
        if (langRes.ok) languages = await langRes.json();
      } catch (e) {}

      // 3. Fetch README
      let readmeContent = "";
      try {
        const readmeRes = await fetch(`https://api.github.com/repos/${owner}/${repo}/readme`);
        if (readmeRes.ok) {
          const readmeData = await readmeRes.json();
          if (readmeData.content) {
            // decode base64
            readmeContent = atob(readmeData.content.replace(/\s/g, ''));
          }
        }
      } catch (e) {}

      // 4. Audit
      const audit = auditRepositoryData({
        repoName: repoData.name,
        description: repoData.description,
        stars: repoData.stargazers_count,
        languages: Object.keys(languages).length > 0 ? languages : { [repoData.language || "JavaScript"]: 1000 },
        readmeContent,
        topics: repoData.topics || []
      });

      const result = {
        name: repoData.name,
        fullName: repoData.full_name,
        description: repoData.description || "No description provided on GitHub.",
        stars: repoData.stargazers_count,
        forks: repoData.forks_count,
        license: repoData.license?.spdx_id || "None",
        topics: repoData.topics || [],
        htmlUrl: repoData.html_url,
        audit
      };

      setActiveAnalysis(result);
      saveToHistory(result);
    } catch (err) {
      setErrorMsg(err.message || "Failed to analyze repository. Check your connection or repo link.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: 1100, margin: '0 auto', paddingBottom: 60 }}>
      {/* BANNER */}
      <section className="dashboard-hero-banner" style={{ marginBottom: 24 }}>
        <div>
          <span className="card-top-label" style={{ color: '#ddd6fe' }}>GITHUB PROJECT ANALYZER</span>
          <h2 style={{ fontSize: '1.8rem', marginBottom: 8 }}>Turn Your Code Repositories into Career Assets</h2>
          <p style={{ maxWidth: 650 }}>
            Enter your GitHub repository link. FuturePath analyzes your tech stack, audits your README documentation,
            scores your career alignment, and pinpoints exactly what to build next.
          </p>
        </div>
      </section>

      {/* INPUT SEARCH BAR */}
      <div className="content-card" style={{ marginBottom: 24, padding: 24 }}>
        <form onSubmit={handleAnalyze} style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          <div style={{ flex: 1, minWidth: 280, position: 'relative' }}>
            <Github size={20} color="var(--text-muted)" style={{ position: 'absolute', left: 14, top: 14 }} />
            <input
              type="text"
              value={repoInput}
              onChange={(e) => setRepoInput(e.target.value)}
              placeholder="e.g. facebook/react or https://github.com/yourname/project"
              style={{
                width: '100%',
                padding: '12px 16px 12px 44px',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--border-light)',
                background: 'var(--bg-input)',
                color: 'var(--text-primary)',
                fontSize: '0.95rem',
                outline: 'none'
              }}
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="btn btn-primary"
            style={{ padding: '12px 28px', whiteSpace: 'nowrap', display: 'flex', alignItems: 'center', gap: 8 }}
          >
            {loading ? <span className="spinner-border spinner-border-sm" /> : <Search size={18} />}
            {loading ? "Auditing Repository..." : "Analyze Repository"}
          </button>
        </form>

        {errorMsg && (
          <div style={{ marginTop: 14, padding: '10px 14px', background: '#fee2e2', borderRadius: 'var(--radius-sm)', color: '#991b1b', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: 8 }}>
            <AlertCircle size={16} />
            {errorMsg}
          </div>
        )}

        {/* DEMO REPOSITORIES PRESETS */}
        <div style={{ marginTop: 18, paddingTop: 16, borderTop: '1px solid var(--border-light)', display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
          <span style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-muted)' }}>
            TRY DEMO STUDENT REPOSITORIES:
          </span>
          {sampleProjects.map((s) => (
            <button
              key={s.id}
              onClick={() => loadSampleProject(s)}
              style={{
                padding: '4px 12px',
                background: 'var(--bg-primary)',
                border: '1px solid var(--border-light)',
                borderRadius: 'var(--radius-full)',
                color: 'var(--text-heading)',
                fontSize: '0.75rem',
                fontWeight: 600,
                cursor: 'pointer'
              }}
            >
              ✦ {s.name}
            </button>
          ))}
        </div>
      </div>

      {/* ANALYSIS RESULTS VIEW */}
      {activeAnalysis && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          {/* HEADER REPO DETAILS CARD */}
          <div className="content-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 16 }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
                  <Github size={24} color="var(--bg-accent)" />
                  <h3 style={{ margin: 0, fontSize: '1.4rem', color: 'var(--text-heading)' }}>
                    {activeAnalysis.fullName}
                  </h3>
                  <a
                    href={activeAnalysis.htmlUrl}
                    target="_blank"
                    rel="noreferrer"
                    style={{ color: 'var(--text-muted)', display: 'inline-flex', alignItems: 'center' }}
                    title="Open on GitHub"
                  >
                    <ExternalLink size={16} />
                  </a>
                </div>
                <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.92rem', maxWidth: 750 }}>
                  {activeAnalysis.description}
                </p>

                {/* Topics / Tags */}
                {activeAnalysis.topics.length > 0 && (
                  <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: 12 }}>
                    {activeAnalysis.topics.map((t, idx) => (
                      <span
                        key={idx}
                        style={{
                          fontSize: '0.72rem',
                          fontWeight: 600,
                          padding: '2px 8px',
                          borderRadius: 'var(--radius-full)',
                          background: 'var(--bg-accent-subtle)',
                          color: 'var(--bg-accent)'
                        }}
                      >
                        #{t}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Stats badges */}
              <div style={{ display: 'flex', gap: 12 }}>
                <div style={{ textAlign: 'center', padding: '8px 14px', background: 'var(--bg-primary)', borderRadius: 'var(--radius-sm)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 4, fontWeight: 700, color: 'var(--text-heading)' }}>
                    <Star size={14} color="#eab308" /> {activeAnalysis.stars}
                  </div>
                  <small style={{ color: 'var(--text-muted)', fontSize: '0.7rem' }}>Stars</small>
                </div>
                <div style={{ textAlign: 'center', padding: '8px 14px', background: 'var(--bg-primary)', borderRadius: 'var(--radius-sm)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 4, fontWeight: 700, color: 'var(--text-heading)' }}>
                    <GitFork size={14} /> {activeAnalysis.forks}
                  </div>
                  <small style={{ color: 'var(--text-muted)', fontSize: '0.7rem' }}>Forks</small>
                </div>
                <div style={{ textAlign: 'center', padding: '8px 14px', background: 'var(--bg-primary)', borderRadius: 'var(--radius-sm)' }}>
                  <div style={{ fontWeight: 700, color: 'var(--text-heading)', fontSize: '0.85rem' }}>
                    {activeAnalysis.license}
                  </div>
                  <small style={{ color: 'var(--text-muted)', fontSize: '0.7rem' }}>License</small>
                </div>
              </div>
            </div>
          </div>

          {/* 3 COLUMN DASHBOARD: DOC SCORE, LANGUAGES, CAREER ALIGNMENT */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 20 }}>
            {/* Documentation Scorecard */}
            <div className="content-card">
              <span className="card-top-label">PORTFOLIO READINESS</span>
              <h3 style={{ margin: '4px 0 14px', color: 'var(--text-heading)' }}>
                Documentation Health Score
              </h3>

              <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 16 }}>
                <div style={{
                  width: 68,
                  height: 68,
                  borderRadius: '50%',
                  background: activeAnalysis.audit.docScore >= 75 ? 'var(--color-success-bg)' : '#fef3c7',
                  border: `4px solid ${activeAnalysis.audit.docScore >= 75 ? 'var(--color-success)' : '#b45309'}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1.4rem',
                  fontWeight: 800,
                  color: activeAnalysis.audit.docScore >= 75 ? 'var(--color-success)' : '#b45309'
                }}>
                  {activeAnalysis.audit.docScore}
                </div>
                <div>
                  <strong style={{ display: 'block', color: 'var(--text-heading)' }}>
                    {activeAnalysis.audit.docScore >= 80 ? "Recruiter Ready 🎉" : activeAnalysis.audit.docScore >= 60 ? "Good Foundation 📈" : "Needs Polish ⚠️"}
                  </strong>
                  <small style={{ color: 'var(--text-muted)' }}>
                    Evaluated against tech recruiter screening standards.
                  </small>
                </div>
              </div>

              {/* Checks */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {activeAnalysis.audit.checks.map((chk, idx) => (
                  <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: '0.82rem' }}>
                    {chk.passed ? (
                      <CheckCircle2 size={16} color="var(--color-success)" style={{ flexShrink: 0 }} />
                    ) : (
                      <XCircle size={16} color="var(--color-danger)" style={{ flexShrink: 0 }} />
                    )}
                    <span style={{ color: chk.passed ? 'var(--text-primary)' : 'var(--text-muted)' }}>
                      {chk.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Language Breakdown */}
            <div className="content-card">
              <span className="card-top-label">CODEBASE ANALYSIS</span>
              <h3 style={{ margin: '4px 0 14px', color: 'var(--text-heading)' }}>
                Programming Languages
              </h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {activeAnalysis.audit.languagePercentages.map((lang, idx) => (
                  <div key={idx}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', marginBottom: 4 }}>
                      <span style={{ fontWeight: 600, color: 'var(--text-heading)' }}>{lang.name}</span>
                      <span style={{ color: 'var(--text-muted)' }}>{lang.percent}%</span>
                    </div>
                    <div className="progress-bar-container" style={{ height: 6 }}>
                      <div className="progress-bar-fill" style={{ width: `${lang.percent}%` }} />
                    </div>
                  </div>
                ))}
              </div>

              <div style={{ marginTop: 20, paddingTop: 14, borderTop: '1px solid var(--border-light)' }}>
                <span className="card-top-label">PRIMARY ARCHITECTURE</span>
                <p style={{ margin: '4px 0 0', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                  Codebase is predominantly powered by <strong>{activeAnalysis.audit.languagePercentages[0]?.name || "Code"}</strong>.
                </p>
              </div>
            </div>

            {/* Target Career Alignment */}
            <div className="content-card">
              <span className="card-top-label">INDUSTRY ALIGNMENT</span>
              <h3 style={{ margin: '4px 0 14px', color: 'var(--text-heading)' }}>
                Target Career Match
              </h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {activeAnalysis.audit.careerAlignments.map((ca, idx) => (
                  <div
                    key={idx}
                    style={{
                      padding: 10,
                      borderRadius: 'var(--radius-sm)',
                      background: idx === 0 ? 'var(--bg-accent-subtle)' : 'var(--bg-primary)',
                      border: idx === 0 ? '1px solid var(--border-accent)' : '1px solid transparent'
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <strong style={{ fontSize: '0.88rem', color: 'var(--text-heading)' }}>
                        {ca.career}
                      </strong>
                      <span style={{ fontWeight: 800, color: ca.match >= 75 ? '#15803d' : 'var(--text-heading)', fontSize: '0.88rem' }}>
                        {ca.match}%
                      </span>
                    </div>
                    <p style={{ margin: '4px 0 0', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                      {ca.reason}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* DEMONSTRATED SKILLS SECTION */}
          <div className="content-card">
            <span className="card-top-label">VERIFIED COMPETENCIES</span>
            <h3 style={{ margin: '4px 0 16px', color: 'var(--text-heading)' }}>
              Skills Proven by this Code Repository
            </h3>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 14 }}>
              {activeAnalysis.audit.detectedSkills.map((sk, idx) => (
                <div
                  key={idx}
                  style={{
                    padding: 14,
                    background: 'var(--bg-primary)',
                    borderRadius: 'var(--radius-sm)',
                    borderLeft: '4px solid var(--bg-accent)'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                    <strong style={{ color: 'var(--text-heading)', fontSize: '0.9rem' }}>{sk.skill}</strong>
                    <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--bg-accent)' }}>
                      {sk.score}/100
                    </span>
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    {sk.evidence}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* ACTIONABLE IMPROVEMENTS & NEXT PROJECTS */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: 20 }}>
            {/* Suggested Improvements */}
            <div className="content-card">
              <span className="card-top-label">PORTFOLIO OPTIMIZATION</span>
              <h3 style={{ margin: '4px 0 16px', color: 'var(--text-heading)' }}>
                Actionable Fixes for Recruiters
              </h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {activeAnalysis.audit.improvements.map((imp, idx) => (
                  <div
                    key={idx}
                    style={{
                      padding: 14,
                      background: 'var(--bg-primary)',
                      borderRadius: 'var(--radius-sm)',
                      display: 'flex',
                      gap: 12,
                      alignItems: 'flex-start'
                    }}
                  >
                    <span style={{
                      fontSize: '0.7rem',
                      fontWeight: 700,
                      padding: '2px 8px',
                      borderRadius: 'var(--radius-full)',
                      background: imp.priority === 'High' ? '#fee2e2' : '#fef3c7',
                      color: imp.priority === 'High' ? '#991b1b' : '#92400e',
                      whiteSpace: 'nowrap'
                    }}>
                      {imp.priority}
                    </span>
                    <div>
                      <strong style={{ fontSize: '0.85rem', color: 'var(--text-heading)', display: 'block', marginBottom: 2 }}>
                        {imp.type}
                      </strong>
                      <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                        {imp.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Next Recommended Projects */}
            <div className="content-card">
              <span className="card-top-label">WHAT TO BUILD NEXT</span>
              <h3 style={{ margin: '4px 0 16px', color: 'var(--text-heading)' }}>
                High-Impact Project Ideas for Your Portfolio
              </h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {activeAnalysis.audit.recommendedNextProjects.map((p, idx) => (
                  <div
                    key={idx}
                    style={{
                      padding: 14,
                      background: 'var(--bg-primary)',
                      borderRadius: 'var(--radius-sm)',
                      border: '1px solid var(--border-light)'
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 4 }}>
                      <strong style={{ color: 'var(--text-heading)', fontSize: '0.9rem' }}>
                        {p.title}
                      </strong>
                      <span style={{ fontSize: '0.7rem', fontWeight: 600, color: 'var(--bg-accent)' }}>
                        {p.impact} Impact
                      </span>
                    </div>
                    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: 8 }}>
                      {p.tech.map((t, tidx) => (
                        <span
                          key={tidx}
                          style={{
                            fontSize: '0.7rem',
                            padding: '2px 6px',
                            background: 'var(--bg-card)',
                            borderRadius: 4,
                            color: 'var(--text-muted)'
                          }}
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
