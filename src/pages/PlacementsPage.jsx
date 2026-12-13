import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  initialPlacementDrives,
  REMINDER_OPTIONS
} from '../data/placementTrackerData';
import {
  trackListingOpportunity,
  computeReminderDate
} from '../store/slices/placementSlice';
import {
  Building2,
  MapPin,
  DollarSign,
  Calendar,
  Check,
  Search,
  Sparkles,
  ExternalLink,
  ClipboardList,
  Bell,
  X,
  GraduationCap
} from 'lucide-react';
import './PlacementTrackerPage.css';

const todayStr = () => new Date().toISOString().slice(0, 10);

export default function PlacementsPage() {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { opportunities } = useSelector((state) => state.placement);

  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [driveModeFilter, setDriveModeFilter] = useState('All');

  // Apply modal state
  const [selectedDrive, setSelectedDrive] = useState(null);
  const [applyForm, setApplyForm] = useState({
    applicationDate: todayStr(),
    interviewDate: '',
    reminderOption: 'follow-up-3d',
    customReminderDate: '',
    interviewNotes: ''
  });

  const appliedSourceIds = useMemo(() => {
    const ids = new Set();
    opportunities.forEach((opp) => {
      if (opp.sourceId) ids.add(opp.sourceId);
    });
    return ids;
  }, [opportunities]);

  const filteredDrives = useMemo(() => {
    const q = search.trim().toLowerCase();
    return initialPlacementDrives.filter((drive) => {
      const matchesCat = categoryFilter === 'All' || drive.category === categoryFilter;
      const matchesMode = driveModeFilter === 'All' || drive.driveMode === driveModeFilter;
      const text = `${drive.company} ${drive.role} ${drive.stream} ${drive.location} ${drive.tags.join(' ')}`.toLowerCase();
      const matchesSearch = !q || text.includes(q);
      return matchesCat && matchesMode && matchesSearch;
    });
  }, [search, categoryFilter, driveModeFilter]);

  const openApplyModal = (drive) => {
    setSelectedDrive(drive);
    setApplyForm({
      applicationDate: todayStr(),
      interviewDate: '',
      reminderOption: 'follow-up-3d',
      customReminderDate: '',
      interviewNotes: `Applied to ${drive.company} (${drive.driveMode}) via Placements Portal.`
    });
  };

  const handleConfirmApply = (e) => {
    e.preventDefault();
    if (!selectedDrive) return;

    const chosenOpt = REMINDER_OPTIONS.find((opt) => opt.id === applyForm.reminderOption);
    const reminderDate = computeReminderDate(
      applyForm.reminderOption,
      applyForm.applicationDate,
      applyForm.interviewDate,
      applyForm.customReminderDate
    );

    dispatch(
      trackListingOpportunity({
        sourceId: selectedDrive.id,
        company: selectedDrive.company,
        role: selectedDrive.role,
        category: selectedDrive.category,
        status: 'Applied',
        priority: 'High',
        compensation: selectedDrive.compensation,
        location: selectedDrive.location,
        applicationDate: applyForm.applicationDate,
        interviewDate: applyForm.interviewDate,
        portalUrl: selectedDrive.applyUrl,
        tags: selectedDrive.tags,
        interviewNotes: applyForm.interviewNotes.trim(),
        reminderOption: applyForm.reminderOption,
        reminderType: chosenOpt?.type || 'Application Follow-up',
        reminderDate,
        platform: `${selectedDrive.driveMode} Placement`
      })
    );

    setSelectedDrive(null);
  };

  return (
    <div style={{ maxWidth: 1180, margin: '0 auto', paddingBottom: 48 }}>
      {/* HEADER */}
      <div style={{ marginBottom: 24 }}>
        <span className="card-top-label">CAMPUS & OFF-CAMPUS DRIVES</span>
        <h2 style={{ fontSize: '2.1rem', color: 'var(--text-heading)', marginBottom: 8 }}>
          Placements & Recruitment Drives
        </h2>
        <p style={{ color: 'var(--text-secondary)', maxWidth: 680 }}>
          Apply to curated placement drives, full-time roles, and internships tailored for {user?.degree || 'Engineering'} students.
          Every application is automatically added to your <strong>Placement & Application Tracker</strong> with custom reminders.
        </p>
      </div>

      {/* BANNER TO TRACKER */}
      <div
        className="content-card"
        style={{
          background: 'linear-gradient(135deg, rgba(124, 58, 237, 0.08) 0%, rgba(109, 40, 217, 0.16) 100%)',
          border: '1.5px solid var(--border-accent)',
          padding: 20,
          marginBottom: 22,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 16
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div className="card-icon-bubble" style={{ width: 44, height: 44, backgroundColor: 'var(--bg-accent)', color: '#ffffff' }}>
            <Sparkles size={20} />
          </div>
          <div>
            <strong style={{ fontSize: '1.05rem', color: 'var(--text-heading)', display: 'block', marginBottom: 2 }}>
              Direct Sync with Placement & Application Tracker
            </strong>
            <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
              Currently tracking <strong>{opportunities.length}</strong> opportunities across Applied, Shortlisted, Interview, Selected & Rejected stages.
            </p>
          </div>
        </div>

        <Link to="/placement-tracker" className="btn btn-primary" style={{ padding: '10px 18px', fontSize: '0.86rem' }}>
          <ClipboardList size={16} /> Open Placement Tracker
        </Link>
      </div>

      {/* FILTER BAR */}
      <div
        className="content-card"
        style={{
          padding: 16,
          marginBottom: 20,
          display: 'flex',
          flexWrap: 'wrap',
          gap: 12,
          alignItems: 'center',
          justifyContent: 'space-between'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flex: 1, minWidth: 220, background: 'var(--bg-input)', border: '1px solid var(--border-light)', borderRadius: 'var(--radius-sm)', padding: '0 12px' }}>
          <Search size={16} color="var(--text-muted)" />
          <input
            type="text"
            placeholder="Search company, role, branch, or skill..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ width: '100%', border: 0, background: 'transparent', padding: '10px 0', color: 'var(--text-primary)', fontSize: '0.86rem' }}
          />
        </div>

        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            style={{ padding: '10px 12px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-light)', background: 'var(--bg-input)', color: 'var(--text-primary)', fontSize: '0.84rem', fontWeight: 600 }}
          >
            <option value="All">All Categories</option>
            <option value="Placement Drive">Placement Drive</option>
            <option value="Job">Job</option>
            <option value="Internship">Internship</option>
          </select>

          <select
            value={driveModeFilter}
            onChange={(e) => setDriveModeFilter(e.target.value)}
            style={{ padding: '10px 12px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-light)', background: 'var(--bg-input)', color: 'var(--text-primary)', fontSize: '0.84rem', fontWeight: 600 }}
          >
            <option value="All">All Modes</option>
            <option value="On-Campus">On-Campus</option>
            <option value="Off-Campus">Off-Campus</option>
          </select>
        </div>
      </div>

      {/* DRIVES LIST */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {filteredDrives.map((drive) => {
          const isApplied = appliedSourceIds.has(drive.id);

          return (
            <div key={drive.id} className="content-card" style={{ padding: 22 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 16 }}>
                <div style={{ flex: 1, minWidth: 250 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', marginBottom: 8 }}>
                    <span className="badge badge-primary">{drive.category}</span>
                    <span className="badge badge-success" style={{ fontSize: '0.7rem' }}>{drive.driveMode}</span>
                    <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                      <GraduationCap size={14} /> {drive.stream}
                    </span>
                  </div>

                  <h3 style={{ fontSize: '1.25rem', color: 'var(--text-heading)', marginBottom: 3 }}>
                    {drive.role}
                  </h3>
                  <p style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-secondary)', marginBottom: 10, display: 'flex', alignItems: 'center', gap: 6 }}>
                    <Building2 size={15} /> {drive.company}
                  </p>

                  <div style={{ display: 'flex', gap: 18, flexWrap: 'wrap', fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: 8 }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                      <MapPin size={14} /> {drive.location}
                    </span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 5, color: 'var(--color-success)', fontWeight: 700 }}>
                      <DollarSign size={14} /> {drive.compensation}
                    </span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                      <Calendar size={14} /> Apply by: {new Date(`${drive.deadline}T00:00:00`).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                    </span>
                  </div>

                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    <strong>Eligibility:</strong> {drive.eligibility}
                  </p>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 8, minWidth: 185 }}>
                  {isApplied ? (
                    <Link to="/placement-tracker" className="btn btn-secondary" style={{ width: '100%' }}>
                      <Check size={16} color="var(--color-success)" /> Tracked in Pipeline
                    </Link>
                  ) : (
                    <button
                      type="button"
                      className="btn btn-primary"
                      style={{ width: '100%' }}
                      onClick={() => openApplyModal(drive)}
                    >
                      Apply & Track
                    </button>
                  )}
                  <a
                    href={drive.applyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline"
                    style={{ width: '100%', fontSize: '0.8rem', padding: '8px 14px' }}
                  >
                    Official Portal <ExternalLink size={13} />
                  </a>
                </div>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 14, paddingTop: 12, borderTop: '1px solid var(--border-subtle)' }}>
                {drive.tags.map((tag, idx) => (
                  <span
                    key={idx}
                    style={{
                      background: 'var(--bg-pill)',
                      color: 'var(--text-heading)',
                      fontSize: '0.74rem',
                      padding: '3px 10px',
                      borderRadius: 'var(--radius-full)',
                      fontWeight: 600
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* APPLY + REMINDER MODAL */}
      {selectedDrive && (
        <div
          className="pt-modal-backdrop"
          role="presentation"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setSelectedDrive(null);
          }}
        >
          <form className="pt-modal-card" onSubmit={handleConfirmApply}>
            <div className="pt-modal-header">
              <div>
                <span className="pt-eyebrow" style={{ color: 'var(--bg-accent)' }}>
                  APPLY & SET REMINDER
                </span>
                <h3>{selectedDrive.company} — {selectedDrive.role}</h3>
              </div>
              <button
                type="button"
                className="pt-icon-btn"
                onClick={() => setSelectedDrive(null)}
                aria-label="Close modal"
              >
                <X size={18} />
              </button>
            </div>

            <div className="pt-form-grid">
              <div className="pt-field">
                <label htmlFor="apply-date">Application Date *</label>
                <input
                  id="apply-date"
                  type="date"
                  required
                  value={applyForm.applicationDate}
                  onChange={(e) => setApplyForm({ ...applyForm, applicationDate: e.target.value })}
                />
              </div>

              <div className="pt-field">
                <label htmlFor="apply-interview-date">Expected Interview / Test Date (optional)</label>
                <input
                  id="apply-interview-date"
                  type="date"
                  value={applyForm.interviewDate}
                  onChange={(e) => setApplyForm({ ...applyForm, interviewDate: e.target.value })}
                />
              </div>
            </div>

            <div className="pt-field">
              <label htmlFor="apply-reminder">
                <Bell size={13} style={{ verticalAlign: 'middle', marginRight: 5 }} />
                Reminder Option (for Placement Tracker)
              </label>
              <select
                id="apply-reminder"
                value={applyForm.reminderOption}
                onChange={(e) => setApplyForm({ ...applyForm, reminderOption: e.target.value })}
              >
                {REMINDER_OPTIONS.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            {applyForm.reminderOption === 'custom' && (
              <div className="pt-field">
                <label htmlFor="apply-custom-reminder">Custom Reminder Date *</label>
                <input
                  id="apply-custom-reminder"
                  type="date"
                  required
                  value={applyForm.customReminderDate}
                  onChange={(e) => setApplyForm({ ...applyForm, customReminderDate: e.target.value })}
                />
              </div>
            )}

            <div className="pt-field">
              <label htmlFor="apply-notes">Application / Interview Notes</label>
              <textarea
                id="apply-notes"
                rows="3"
                value={applyForm.interviewNotes}
                onChange={(e) => setApplyForm({ ...applyForm, interviewNotes: e.target.value })}
                placeholder="Add prep checklist, referral details, or round info..."
              />
            </div>

            <div className="pt-modal-actions">
              <button type="button" className="btn btn-secondary" onClick={() => setSelectedDrive(null)}>
                Cancel
              </button>
              <button type="submit" className="btn btn-primary">
                Confirm Apply & Add to Tracker
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
