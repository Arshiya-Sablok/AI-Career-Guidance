import React, { useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import confetti from 'canvas-confetti';
import {
  addOpportunity,
  updateOpportunity,
  updateOpportunityStatus,
  setOpportunityReminder,
  toggleReminderDone,
  deleteOpportunity,
  restoreSampleOpportunities,
  computeReminderDate
} from '../store/slices/placementSlice';
import {
  APPLICATION_STATUSES,
  APPLICATION_CATEGORIES,
  PRIORITY_LEVELS,
  REMINDER_OPTIONS,
  REMINDER_TYPES
} from '../data/placementTrackerData';
import {
  Plus,
  Search,
  Briefcase,
  CheckCircle2,
  Clock,
  Award,
  TrendingUp,
  Calendar,
  MapPin,
  DollarSign,
  ExternalLink,
  Pencil,
  Trash2,
  X,
  LayoutGrid,
  List,
  ArrowRight,
  Download,
  Building2,
  BellRing,
  Bell,
  Check,
  RotateCcw,
  XCircle,
  BarChart3
} from 'lucide-react';
import './PlacementTrackerPage.css';

const todayStr = () => new Date().toISOString().slice(0, 10);

const getStatusBadgeClass = (statusId) => {
  const match = APPLICATION_STATUSES.find((s) => s.id === statusId);
  return match ? match.badgeClass : 'status-applied';
};

const getNextStatus = (currentStatus) => {
  const flow = ['Applied', 'Shortlisted', 'Interview', 'Selected'];
  const idx = flow.indexOf(currentStatus);
  if (idx === -1 || idx >= flow.length - 1) return null;
  return flow[idx + 1];
};

const getDaysUntil = (dateStr) => {
  if (!dateStr) return null;
  const target = new Date(`${dateStr}T00:00:00`);
  const now = new Date(`${todayStr()}T00:00:00`);
  return Math.round((target - now) / (1000 * 60 * 60 * 24));
};

const formatDateShort = (dateStr) => {
  if (!dateStr) return '—';
  return new Date(`${dateStr}T00:00:00`).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  });
};

const emptyForm = () => ({
  company: '',
  role: '',
  category: 'Job',
  status: 'Applied',
  priority: 'High',
  compensation: '',
  location: '',
  applicationDate: todayStr(),
  interviewDate: '',
  portalUrl: '',
  tagsInput: '',
  interviewNotes: '',
  reminderOption: 'follow-up-3d',
  reminderType: 'Application Follow-up',
  customReminderDate: ''
});

export default function PlacementTrackerPage() {
  const dispatch = useDispatch();
  const { opportunities } = useSelector((state) => state.placement);

  const [viewMode, setViewMode] = useState('list'); // 'list' | 'board'
  const [statusFilter, setStatusFilter] = useState('All');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [search, setSearch] = useState('');

  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);

  // Selection statistics & counts
  const stats = useMemo(() => {
    const total = opportunities.length;
    const applied = opportunities.filter((o) => o.status === 'Applied').length;
    const shortlisted = opportunities.filter((o) => o.status === 'Shortlisted').length;
    const interview = opportunities.filter((o) => o.status === 'Interview').length;
    const selected = opportunities.filter((o) => o.status === 'Selected').length;
    const rejected = opportunities.filter((o) => o.status === 'Rejected').length;

    const shortlistRate = total > 0 ? Math.round(((shortlisted + interview + selected) / total) * 100) : 0;
    const interviewRate = total > 0 ? Math.round(((interview + selected) / total) * 100) : 0;
    const selectionRate = total > 0 ? Math.round((selected / total) * 100) : 0;

    return {
      total,
      applied,
      shortlisted,
      interview,
      selected,
      rejected,
      shortlistRate,
      interviewRate,
      selectionRate
    };
  }, [opportunities]);

  const statusCounts = useMemo(() => ({
    All: stats.total,
    Applied: stats.applied,
    Shortlisted: stats.shortlisted,
    Interview: stats.interview,
    Selected: stats.selected,
    Rejected: stats.rejected
  }), [stats]);

  // Reminders list (all items that have an active reminder option & date)
  const reminderItems = useMemo(() => {
    return opportunities
      .filter((o) => o.reminderOption && o.reminderOption !== 'none' && o.reminderDate)
      .map((o) => ({ ...o, daysLeft: getDaysUntil(o.reminderDate) }))
      .sort((a, b) => {
        if (a.reminderDone !== b.reminderDone) return a.reminderDone ? 1 : -1;
        return (a.daysLeft ?? 999) - (b.daysLeft ?? 999);
      });
  }, [opportunities]);

  const activeReminderCount = reminderItems.filter((r) => !r.reminderDone).length;

  // Filtered opportunities
  const filteredOpportunities = useMemo(() => {
    const q = search.trim().toLowerCase();
    return opportunities.filter((item) => {
      const matchesStatus = statusFilter === 'All' || item.status === statusFilter;
      const matchesCat = categoryFilter === 'All' || item.category === categoryFilter;
      const searchable = `${item.company} ${item.role} ${item.location} ${item.interviewNotes || ''} ${(item.tags || []).join(' ')}`.toLowerCase();
      const matchesSearch = !q || searchable.includes(q);
      return matchesStatus && matchesCat && matchesSearch;
    });
  }, [opportunities, statusFilter, categoryFilter, search]);

  const openAddModal = () => {
    setEditingId(null);
    setForm(emptyForm());
    setModalOpen(true);
  };

  const openEditModal = (item) => {
    setEditingId(item.id);
    setForm({
      company: item.company || '',
      role: item.role || '',
      category: item.category || 'Job',
      status: item.status || 'Applied',
      priority: item.priority || 'Medium',
      compensation: item.compensation || '',
      location: item.location || '',
      applicationDate: item.applicationDate || todayStr(),
      interviewDate: item.interviewDate || '',
      portalUrl: item.portalUrl || '',
      tagsInput: (item.tags || []).join(', '),
      interviewNotes: item.interviewNotes || '',
      reminderOption: item.reminderOption || 'none',
      reminderType: item.reminderType || 'Application Follow-up',
      customReminderDate: item.reminderDate || ''
    });
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setEditingId(null);
  };

  const triggerSelectedConfetti = () => {
    try {
      confetti({ particleCount: 75, spread: 65, origin: { y: 0.6 } });
    } catch (e) {}
  };

  const handleStatusChange = (id, newStatus) => {
    dispatch(updateOpportunityStatus({ id, status: newStatus }));
    if (newStatus === 'Selected') {
      triggerSelectedConfetti();
    }
  };

  const handleQuickReminderOptionChange = (item, optionId) => {
    const opt = REMINDER_OPTIONS.find((o) => o.id === optionId);
    let targetDate = computeReminderDate(
      optionId,
      item.applicationDate,
      item.interviewDate,
      item.reminderDate || todayStr()
    );
    if (optionId === 'custom' && !targetDate) {
      targetDate = todayStr();
    }
    if ((optionId === 'interview-1d' || optionId === 'interview-2d') && !item.interviewDate) {
      // Fallback to tomorrow if interview date hasn't been set yet
      targetDate = computeReminderDate('tomorrow', item.applicationDate, item.interviewDate);
    }

    dispatch(
      setOpportunityReminder({
        id: item.id,
        reminderOption: optionId,
        reminderType: opt?.type || item.reminderType || 'Application Follow-up',
        reminderDate: targetDate,
        reminderDone: false
      })
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.company.trim() || !form.role.trim()) return;

    const tags = form.tagsInput
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);

    const opt = REMINDER_OPTIONS.find((o) => o.id === form.reminderOption);
    let computedReminderDate = computeReminderDate(
      form.reminderOption,
      form.applicationDate,
      form.interviewDate,
      form.customReminderDate
    );
    if ((form.reminderOption === 'interview-1d' || form.reminderOption === 'interview-2d') && !computedReminderDate) {
      computedReminderDate = form.customReminderDate || todayStr();
    }

    const payload = {
      company: form.company.trim(),
      role: form.role.trim(),
      category: form.category,
      status: form.status,
      priority: form.priority,
      compensation: form.compensation.trim(),
      location: form.location.trim(),
      applicationDate: form.applicationDate,
      interviewDate: form.interviewDate,
      portalUrl: form.portalUrl.trim(),
      tags,
      interviewNotes: form.interviewNotes.trim(),
      reminderOption: form.reminderOption,
      reminderType: form.reminderType || opt?.type || 'Application Follow-up',
      reminderDate: computedReminderDate,
      reminderDone: false
    };

    if (editingId) {
      dispatch(updateOpportunity({ id: editingId, updates: payload }));
    } else {
      dispatch(addOpportunity(payload));
    }

    if (payload.status === 'Selected') {
      triggerSelectedConfetti();
    }

    closeModal();
  };

  const handleExportCSV = () => {
    const headers = [
      'Company',
      'Job Role',
      'Category',
      'Status',
      'Priority',
      'Package/Stipend',
      'Location',
      'Application Date',
      'Interview Date',
      'Reminder Type',
      'Reminder Date',
      'Interview Notes',
      'Portal URL'
    ];
    const escapeCell = (val) => `"${String(val || '').replace(/"/g, '""')}"`;
    const rows = opportunities.map((o) =>
      [
        o.company,
        o.role,
        o.category,
        o.status,
        o.priority,
        o.compensation,
        o.location,
        o.applicationDate,
        o.interviewDate,
        o.reminderType,
        o.reminderDate,
        o.interviewNotes,
        o.portalUrl
      ]
        .map(escapeCell)
        .join(',')
    );
    const csvContent = [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `FuturePath_Placement_Tracker_${todayStr()}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="placement-tracker-page">
      {/* HERO BANNER */}
      <section className="pt-hero">
        <div>
          <span className="pt-eyebrow">APPLY • TRACK • GET SELECTED</span>
          <h2>Placement & Application Tracker</h2>
          <p>
            Track job, internship, and placement drive applications from Applied to Selected — with application & interview dates, notes, reminders, and selection statistics.
          </p>
        </div>
        <div className="pt-hero-actions">
          <Link to="/placements" className="pt-btn-hero-secondary">
            <Building2 size={16} /> Apply to Placements
          </Link>
          <button type="button" className="pt-btn-hero-secondary" onClick={handleExportCSV}>
            <Download size={16} /> Export CSV
          </button>
          <button type="button" className="pt-btn-hero-primary" onClick={openAddModal}>
            <Plus size={18} /> Add Application
          </button>
        </div>
      </section>

      {/* 5 STATUS SUMMARY CARDS */}
      <section className="pt-stats-grid">
        <article className="pt-stat-card">
          <span className="pt-stat-icon blue"><Briefcase size={20} /></span>
          <div>
            <small>Applied</small>
            <strong>{stats.applied}</strong>
          </div>
        </article>
        <article className="pt-stat-card">
          <span className="pt-stat-icon purple"><Clock size={20} /></span>
          <div>
            <small>Shortlisted</small>
            <strong>{stats.shortlisted}</strong>
          </div>
        </article>
        <article className="pt-stat-card">
          <span className="pt-stat-icon amber"><Building2 size={20} /></span>
          <div>
            <small>Interview</small>
            <strong>{stats.interview}</strong>
          </div>
        </article>
        <article className="pt-stat-card">
          <span className="pt-stat-icon green"><Award size={20} /></span>
          <div>
            <small>Selected</small>
            <strong>{stats.selected}</strong>
          </div>
        </article>
        <article className="pt-stat-card">
          <span className="pt-stat-icon red"><XCircle size={20} /></span>
          <div>
            <small>Rejected</small>
            <strong>{stats.rejected}</strong>
          </div>
        </article>
      </section>

      {/* SELECTION STATISTICS & REMINDERS PANEL */}
      <section className="pt-insights-grid">
        {/* Selection Statistics */}
        <article className="pt-panel-card">
          <div className="pt-panel-header">
            <h3>
              <BarChart3 size={18} color="var(--bg-accent)" />
              Selection Statistics
            </h3>
            <span style={{ fontSize: '0.76rem', color: 'var(--text-muted)', fontWeight: 700 }}>
              {stats.total} Total Applications
            </span>
          </div>

          <div className="pt-rate-pills">
            <div className="pt-rate-box">
              <small>Shortlist Rate</small>
              <strong>{stats.shortlistRate}%</strong>
            </div>
            <div className="pt-rate-box">
              <small>Interview Rate</small>
              <strong>{stats.interviewRate}%</strong>
            </div>
            <div className="pt-rate-box">
              <small>Selection Rate</small>
              <strong style={{ color: 'var(--color-success)' }}>{stats.selectionRate}%</strong>
            </div>
          </div>

          <div className="pt-funnel-list">
            {APPLICATION_STATUSES.map((st) => {
              const count = statusCounts[st.id] || 0;
              const pct = stats.total > 0 ? Math.round((count / stats.total) * 100) : 0;
              return (
                <div className="pt-funnel-row" key={st.id}>
                  <span>{st.label}</span>
                  <div className="pt-funnel-track">
                    <div className="pt-funnel-fill" style={{ width: `${pct}%` }} />
                  </div>
                  <strong>{count} ({pct}%)</strong>
                </div>
              );
            })}
          </div>
        </article>

        {/* Reminders Panel */}
        <article className="pt-panel-card">
          <div className="pt-panel-header">
            <h3>
              <BellRing size={18} color="var(--bg-accent)" />
              Application & Interview Reminders
            </h3>
            <span style={{ fontSize: '0.76rem', color: 'var(--text-muted)', fontWeight: 700 }}>
              {activeReminderCount} Active
            </span>
          </div>

          {reminderItems.length === 0 ? (
            <div style={{ padding: '22px 12px', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.84rem' }}>
              No active reminders yet. Choose a reminder option on any application below to stay on track!
            </div>
          ) : (
            <div className="pt-reminder-list">
              {reminderItems.map((item) => {
                const dueLabel =
                  item.reminderDone
                    ? 'Completed'
                    : item.daysLeft < 0
                      ? `${Math.abs(item.daysLeft)}d overdue`
                      : item.daysLeft === 0
                        ? 'Due Today'
                        : item.daysLeft === 1
                          ? 'Tomorrow'
                          : `In ${item.daysLeft} days`;
                const urgencyClass =
                  item.reminderDone ? 'normal' : item.daysLeft <= 0 ? 'urgent' : item.daysLeft <= 2 ? 'soon' : 'normal';

                return (
                  <div className={`pt-reminder-item ${item.reminderDone ? 'done' : ''}`} key={item.id}>
                    <div>
                      <strong>{item.company} — {item.role}</strong>
                      <span>
                        {item.reminderType || 'Reminder'} • {formatDateShort(item.reminderDate)}
                      </span>
                    </div>
                    <div className="pt-reminder-right">
                      <span className={`pt-due-pill ${urgencyClass}`}>{dueLabel}</span>
                      <button
                        type="button"
                        className="pt-icon-btn"
                        style={{ width: 30, height: 30 }}
                        title={item.reminderDone ? 'Reopen reminder' : 'Mark reminder done'}
                        onClick={() => dispatch(toggleReminderDone(item.id))}
                      >
                        <Check size={14} color={item.reminderDone ? 'var(--color-success)' : undefined} />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </article>
      </section>

      {/* MAIN TRACKER WORKSPACE */}
      <section className="pt-workspace">
        <div className="pt-toolbar">
          <div className="pt-toolbar-left">
            <div className="pt-search-box">
              <Search size={16} />
              <input
                aria-label="Search applications"
                placeholder="Search company, job role, location, or interview notes..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <select
              aria-label="Filter by application category"
              className="pt-select"
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
            >
              <option value="All">All Categories (Jobs & Internships)</option>
              {APPLICATION_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          <div className="pt-view-toggle" role="group" aria-label="View mode">
            <button
              type="button"
              className={viewMode === 'list' ? 'active' : ''}
              onClick={() => setViewMode('list')}
            >
              <List size={15} /> List
            </button>
            <button
              type="button"
              className={viewMode === 'board' ? 'active' : ''}
              onClick={() => setViewMode('board')}
            >
              <LayoutGrid size={15} /> Board
            </button>
          </div>
        </div>

        {/* STATUS FILTER PILLS */}
        {viewMode === 'list' && (
          <div className="pt-stage-pills">
            <button
              type="button"
              className={`pt-stage-pill ${statusFilter === 'All' ? 'active' : ''}`}
              onClick={() => setStatusFilter('All')}
            >
              All <span className="pt-stage-count">{statusCounts.All}</span>
            </button>
            {APPLICATION_STATUSES.map((st) => (
              <button
                type="button"
                key={st.id}
                className={`pt-stage-pill ${statusFilter === st.id ? 'active' : ''}`}
                onClick={() => setStatusFilter(st.id)}
              >
                {st.label}
                <span className="pt-stage-count">{statusCounts[st.id] || 0}</span>
              </button>
            ))}
          </div>
        )}

        {/* CONTENT: LIST OR BOARD */}
        {filteredOpportunities.length === 0 ? (
          <div className="pt-empty">
            <span className="pt-empty-icon"><Briefcase size={24} /></span>
            <h4>
              {opportunities.length === 0
                ? 'No applications tracked yet'
                : 'No matching applications found'}
            </h4>
            <p>
              {opportunities.length === 0
                ? 'Apply from the Placements, Jobs, or Internships pages—or add an application manually.'
                : 'Try adjusting your search query or clearing status and category filters.'}
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 10, flexWrap: 'wrap' }}>
              <button type="button" className="btn btn-primary" onClick={openAddModal}>
                <Plus size={16} /> Add Application
              </button>
              <Link to="/placements" className="btn btn-secondary">
                Browse Placements
              </Link>
              {opportunities.length === 0 && (
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => dispatch(restoreSampleOpportunities())}
                >
                  <RotateCcw size={15} /> Load Sample Data
                </button>
              )}
            </div>
          </div>
        ) : viewMode === 'list' ? (
          <div className="pt-list-grid">
            {filteredOpportunities.map((item) => {
              const nextStatus = getNextStatus(item.status);
              return (
                <article className="pt-opp-card" key={item.id}>
                  <div className="pt-opp-top">
                    <div style={{ flex: 1, minWidth: 240 }}>
                      <div className="pt-opp-badges">
                        <span className={`pt-stage-badge ${getStatusBadgeClass(item.status)}`}>
                          {item.status}
                        </span>
                        <span className="pt-type-badge">{item.category}</span>
                        <span className={`pt-priority-badge ${(item.priority || 'Medium').toLowerCase()}`}>
                          {item.priority || 'Medium'} Priority
                        </span>
                      </div>

                      <h3 className="pt-opp-title">{item.role}</h3>
                      <p className="pt-opp-company">{item.company}</p>

                      <div className="pt-opp-meta">
                        {item.location && (
                          <span><MapPin size={14} /> {item.location}</span>
                        )}
                        {item.compensation && (
                          <span style={{ color: 'var(--color-success)', fontWeight: 700 }}>
                            <DollarSign size={14} /> {item.compensation}
                          </span>
                        )}
                        <span>
                          <CheckCircle2 size={14} /> Applied: {formatDateShort(item.applicationDate)}
                        </span>
                        <span>
                          <Calendar size={14} /> Interview Date: {formatDateShort(item.interviewDate)}
                        </span>
                      </div>

                      <div className="pt-opp-notes-box">
                        <strong>Interview Notes:</strong>{' '}
                        {item.interviewNotes ? item.interviewNotes : 'No interview notes added yet.'}
                      </div>
                    </div>

                    <div className="pt-opp-actions">
                      <select
                        aria-label={`Change status for ${item.company}`}
                        className="pt-stage-select"
                        value={item.status}
                        onChange={(e) => handleStatusChange(item.id, e.target.value)}
                      >
                        {APPLICATION_STATUSES.map((st) => (
                          <option key={st.id} value={st.id}>{st.label}</option>
                        ))}
                      </select>

                      {nextStatus && (
                        <button
                          type="button"
                          className="pt-advance-btn"
                          onClick={() => handleStatusChange(item.id, nextStatus)}
                        >
                          Move to {nextStatus} <ArrowRight size={13} />
                        </button>
                      )}

                      <button
                        type="button"
                        className="pt-icon-btn"
                        aria-label={`Edit ${item.company}`}
                        onClick={() => openEditModal(item)}
                      >
                        <Pencil size={15} />
                      </button>
                      <button
                        type="button"
                        className="pt-icon-btn danger"
                        aria-label={`Delete ${item.company}`}
                        onClick={() => dispatch(deleteOpportunity(item.id))}
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </div>

                  {/* SELECTABLE REMINDER OPTION BAR */}
                  <div className="pt-reminder-inline">
                    <div className="pt-reminder-inline-left">
                      <Bell size={15} color="var(--bg-accent)" />
                      <strong>Reminder:</strong>
                      <select
                        aria-label={`Select reminder option for ${item.company}`}
                        className="pt-stage-select"
                        value={item.reminderOption || 'none'}
                        onChange={(e) => handleQuickReminderOptionChange(item, e.target.value)}
                      >
                        {REMINDER_OPTIONS.map((opt) => (
                          <option key={opt.id} value={opt.id}>{opt.label}</option>
                        ))}
                      </select>

                      {item.reminderOption && item.reminderOption !== 'none' && (
                        <input
                          type="date"
                          aria-label={`Reminder date for ${item.company}`}
                          className="pt-stage-select"
                          value={item.reminderDate || ''}
                          onChange={(e) =>
                            dispatch(
                              setOpportunityReminder({
                                id: item.id,
                                reminderOption: 'custom',
                                reminderType: item.reminderType || 'Custom Reminder',
                                reminderDate: e.target.value,
                                reminderDone: false
                              })
                            )
                          }
                        />
                      )}
                    </div>

                    {item.reminderOption && item.reminderOption !== 'none' && item.reminderDate && (
                      <span style={{ fontSize: '0.76rem', fontWeight: 700, color: item.reminderDone ? 'var(--color-success)' : 'var(--bg-accent)' }}>
                        {item.reminderDone ? 'Reminder Completed' : `Scheduled for ${formatDateShort(item.reminderDate)}`}
                      </span>
                    )}
                  </div>

                  <div className="pt-opp-footer">
                    <div className="pt-tags">
                      {(item.tags || []).map((tag, idx) => (
                        <span className="pt-tag" key={idx}>{tag}</span>
                      ))}
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                      <Link to="/company-prep" className="pt-link-inline">
                        <Building2 size={14} /> Prep Guide
                      </Link>
                      {item.portalUrl && (
                        <a
                          href={item.portalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="pt-link-inline"
                        >
                          Open Portal <ExternalLink size={13} />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          /* PIPELINE BOARD VIEW */
          <div className="pt-board">
            {APPLICATION_STATUSES.map((st) => {
              const colItems = filteredOpportunities.filter((o) => o.status === st.id);
              return (
                <div className="pt-board-col" key={st.id}>
                  <div className="pt-board-col-header">
                    <strong>{st.label}</strong>
                    <span>{colItems.length}</span>
                  </div>

                  {colItems.length === 0 ? (
                    <p style={{ fontSize: '0.76rem', color: 'var(--text-muted)', textAlign: 'center', marginTop: 18 }}>
                      No applications in {st.label}
                    </p>
                  ) : (
                    colItems.map((item) => {
                      const nextStatus = getNextStatus(item.status);
                      return (
                        <div className="pt-board-card" key={item.id}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 6 }}>
                            <span className={`pt-priority-badge ${(item.priority || 'Medium').toLowerCase()}`}>
                              {item.priority || 'Medium'}
                            </span>
                            <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                              {item.category}
                            </span>
                          </div>

                          <h4>{item.role}</h4>
                          <span className="pt-board-card-company">{item.company}</span>

                          <div className="pt-board-card-meta">
                            <span>Applied: {formatDateShort(item.applicationDate)}</span>
                            {item.interviewDate && <span>Interview: {formatDateShort(item.interviewDate)}</span>}
                            {item.reminderDate && !item.reminderDone && (
                              <span>Reminder: {formatDateShort(item.reminderDate)}</span>
                            )}
                          </div>

                          <div className="pt-board-card-footer">
                            {nextStatus ? (
                              <button
                                type="button"
                                className="pt-advance-btn"
                                onClick={() => handleStatusChange(item.id, nextStatus)}
                              >
                                {nextStatus} <ArrowRight size={12} />
                              </button>
                            ) : (
                              <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                                Final Status
                              </span>
                            )}
                            <div style={{ display: 'flex', gap: 4 }}>
                              <button
                                type="button"
                                className="pt-icon-btn"
                                style={{ width: 28, height: 28 }}
                                aria-label={`Edit ${item.company}`}
                                onClick={() => openEditModal(item)}
                              >
                                <Pencil size={13} />
                              </button>
                              <button
                                type="button"
                                className="pt-icon-btn danger"
                                style={{ width: 28, height: 28 }}
                                aria-label={`Delete ${item.company}`}
                                onClick={() => dispatch(deleteOpportunity(item.id))}
                              >
                                <Trash2 size={13} />
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* ADD / EDIT MODAL */}
      {modalOpen && (
        <div
          className="pt-modal-backdrop"
          role="presentation"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) closeModal();
          }}
        >
          <form className="pt-modal-card" onSubmit={handleSubmit}>
            <div className="pt-modal-header">
              <div>
                <span className="pt-eyebrow" style={{ color: 'var(--bg-accent)' }}>
                  PLACEMENT & APPLICATION TRACKER
                </span>
                <h3>{editingId ? 'Edit Application' : 'Add Job / Internship Application'}</h3>
              </div>
              <button type="button" className="pt-icon-btn" onClick={closeModal} aria-label="Close modal">
                <X size={18} />
              </button>
            </div>

            <div className="pt-form-grid">
              <div className="pt-field">
                <label htmlFor="pt-company">Company Name *</label>
                <input
                  id="pt-company"
                  required
                  autoFocus
                  placeholder="e.g. Microsoft, TCS, Razorpay"
                  value={form.company}
                  onChange={(e) => setForm({ ...form, company: e.target.value })}
                />
              </div>

              <div className="pt-field">
                <label htmlFor="pt-role">Job Role *</label>
                <input
                  id="pt-role"
                  required
                  placeholder="e.g. Software Engineer Intern"
                  value={form.role}
                  onChange={(e) => setForm({ ...form, role: e.target.value })}
                />
              </div>

              <div className="pt-field">
                <label htmlFor="pt-category">Category</label>
                <select
                  id="pt-category"
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                >
                  {APPLICATION_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              <div className="pt-field">
                <label htmlFor="pt-status">Application Status</label>
                <select
                  id="pt-status"
                  value={form.status}
                  onChange={(e) => setForm({ ...form, status: e.target.value })}
                >
                  {APPLICATION_STATUSES.map((st) => (
                    <option key={st.id} value={st.id}>{st.label}</option>
                  ))}
                </select>
              </div>

              <div className="pt-field">
                <label htmlFor="pt-app-date">Application Date *</label>
                <input
                  id="pt-app-date"
                  type="date"
                  required
                  value={form.applicationDate}
                  onChange={(e) => setForm({ ...form, applicationDate: e.target.value })}
                />
              </div>

              <div className="pt-field">
                <label htmlFor="pt-int-date">Interview Date</label>
                <input
                  id="pt-int-date"
                  type="date"
                  value={form.interviewDate}
                  onChange={(e) => setForm({ ...form, interviewDate: e.target.value })}
                />
              </div>

              <div className="pt-field">
                <label htmlFor="pt-priority">Priority</label>
                <select
                  id="pt-priority"
                  value={form.priority}
                  onChange={(e) => setForm({ ...form, priority: e.target.value })}
                >
                  {PRIORITY_LEVELS.map((p) => (
                    <option key={p} value={p}>{p}</option>
                  ))}
                </select>
              </div>

              <div className="pt-field">
                <label htmlFor="pt-comp">Package / Stipend</label>
                <input
                  id="pt-comp"
                  placeholder="e.g. ₹12 LPA or ₹40,000 / month"
                  value={form.compensation}
                  onChange={(e) => setForm({ ...form, compensation: e.target.value })}
                />
              </div>

              <div className="pt-field">
                <label htmlFor="pt-location">Location</label>
                <input
                  id="pt-location"
                  placeholder="e.g. Bengaluru, Remote"
                  value={form.location}
                  onChange={(e) => setForm({ ...form, location: e.target.value })}
                />
              </div>

              <div className="pt-field">
                <label htmlFor="pt-url">Application / Portal URL</label>
                <input
                  id="pt-url"
                  type="url"
                  placeholder="https://..."
                  value={form.portalUrl}
                  onChange={(e) => setForm({ ...form, portalUrl: e.target.value })}
                />
              </div>

              <div className="pt-field">
                <label htmlFor="pt-rem-opt">Reminder Option</label>
                <select
                  id="pt-rem-opt"
                  value={form.reminderOption}
                  onChange={(e) => {
                    const optId = e.target.value;
                    const opt = REMINDER_OPTIONS.find((o) => o.id === optId);
                    setForm({
                      ...form,
                      reminderOption: optId,
                      reminderType: opt?.type || form.reminderType
                    });
                  }}
                >
                  {REMINDER_OPTIONS.map((opt) => (
                    <option key={opt.id} value={opt.id}>{opt.label}</option>
                  ))}
                </select>
              </div>

              <div className="pt-field">
                <label htmlFor="pt-rem-type">Reminder Type</label>
                <select
                  id="pt-rem-type"
                  value={form.reminderType}
                  disabled={form.reminderOption === 'none'}
                  onChange={(e) => setForm({ ...form, reminderType: e.target.value })}
                >
                  {REMINDER_TYPES.map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>
            </div>

            {form.reminderOption === 'custom' && (
              <div className="pt-field">
                <label htmlFor="pt-custom-rem">Custom Reminder Date *</label>
                <input
                  id="pt-custom-rem"
                  type="date"
                  required
                  value={form.customReminderDate}
                  onChange={(e) => setForm({ ...form, customReminderDate: e.target.value })}
                />
              </div>
            )}

            <div className="pt-field">
              <label htmlFor="pt-tags">Skills / Tags (comma-separated)</label>
              <input
                id="pt-tags"
                placeholder="e.g. React, DSA, SQL, System Design"
                value={form.tagsInput}
                onChange={(e) => setForm({ ...form, tagsInput: e.target.value })}
              />
            </div>

            <div className="pt-field">
              <label htmlFor="pt-notes">Interview Notes</label>
              <textarea
                id="pt-notes"
                rows="3"
                placeholder="Topics asked, round feedback, interviewer questions, next prep steps..."
                value={form.interviewNotes}
                onChange={(e) => setForm({ ...form, interviewNotes: e.target.value })}
              />
            </div>

            <div className="pt-modal-actions">
              <button type="button" className="btn btn-secondary" onClick={closeModal}>
                Cancel
              </button>
              <button type="submit" className="btn btn-primary">
                {editingId ? 'Save Changes' : 'Add to Tracker'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
