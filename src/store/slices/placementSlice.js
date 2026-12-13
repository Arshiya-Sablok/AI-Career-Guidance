import { createSlice } from '@reduxjs/toolkit';
import { resetAllUserData } from '../actions.js';
import { initialPlacementOpportunities, REMINDER_OPTIONS } from '../../data/placementTrackerData.js';

const STORAGE_KEY = 'futurepath_placement_applications_v2';

const STATUS_MIGRATION_MAP = {
  Saved: 'Applied',
  Applied: 'Applied',
  'Online Assessment': 'Shortlisted',
  Shortlisted: 'Shortlisted',
  Interview: 'Interview',
  Offer: 'Selected',
  Selected: 'Selected',
  Rejected: 'Rejected'
};

export const computeReminderDate = (optionId, applicationDate, interviewDate, customDate = '') => {
  if (optionId === 'none') return '';
  if (optionId === 'custom') return customDate || '';

  const opt = REMINDER_OPTIONS.find((item) => item.id === optionId);
  if (!opt) return customDate || '';

  if (typeof opt.relativeToInterview === 'number') {
    if (!interviewDate) return '';
    const d = new Date(`${interviewDate}T00:00:00`);
    d.setDate(d.getDate() + opt.relativeToInterview);
    return d.toISOString().slice(0, 10);
  }

  if (typeof opt.daysOffset === 'number') {
    const base = applicationDate ? new Date(`${applicationDate}T00:00:00`) : new Date();
    base.setDate(base.getDate() + opt.daysOffset);
    return base.toISOString().slice(0, 10);
  }

  return customDate || '';
};

const normalizeOpportunity = (item) => {
  const status = STATUS_MIGRATION_MAP[item.status || item.stage] || 'Applied';
  return {
    id: item.id || `pl-${Date.now()}-${Math.random().toString(16).slice(2, 6)}`,
    company: item.company || '',
    role: item.role || '',
    category: item.category || (item.type === 'Internship' ? 'Internship' : item.type === 'On-Campus Drive' ? 'Placement Drive' : 'Job'),
    status,
    priority: item.priority || 'Medium',
    compensation: item.compensation || '',
    location: item.location || '',
    applicationDate: item.applicationDate || item.appliedDate || new Date().toISOString().slice(0, 10),
    interviewDate: item.interviewDate || item.nextDate || '',
    portalUrl: item.portalUrl || '',
    tags: Array.isArray(item.tags) ? item.tags : [],
    interviewNotes: item.interviewNotes ?? item.notes ?? '',
    reminderOption: item.reminderOption || (item.reminderDate ? 'custom' : 'none'),
    reminderType: item.reminderType || 'Application Follow-up',
    reminderDate: item.reminderDate || '',
    reminderDone: Boolean(item.reminderDone),
    sourceId: item.sourceId || null
  };
};

const loadOpportunities = () => {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      const saved = localStorage.getItem(STORAGE_KEY) || localStorage.getItem('futurepath_placement_opportunities');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          return parsed.map(normalizeOpportunity);
        }
      }
    }
  } catch (e) {
    console.error('Could not load placement applications:', e);
  }
  return initialPlacementOpportunities;
};

const saveOpportunities = (items) => {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    }
  } catch (e) {
    console.error('Could not save placement applications:', e);
  }
};

const initialState = {
  opportunities: loadOpportunities()
};

export const placementSlice = createSlice({
  name: 'placement',
  initialState,
  reducers: {
    addOpportunity: (state, action) => {
      const normalized = normalizeOpportunity(action.payload);
      state.opportunities.unshift(normalized);
      saveOpportunities(state.opportunities);
    },
    updateOpportunity: (state, action) => {
      const { id, updates } = action.payload;
      const idx = state.opportunities.findIndex((o) => o.id === id);
      if (idx !== -1) {
        state.opportunities[idx] = normalizeOpportunity({
          ...state.opportunities[idx],
          ...updates,
          id
        });
        saveOpportunities(state.opportunities);
      }
    },
    updateOpportunityStatus: (state, action) => {
      const { id, status } = action.payload;
      const item = state.opportunities.find((o) => o.id === id);
      if (item) {
        item.status = STATUS_MIGRATION_MAP[status] || status;
        saveOpportunities(state.opportunities);
      }
    },
    setOpportunityReminder: (state, action) => {
      const { id, reminderOption, reminderType, reminderDate, reminderDone = false } = action.payload;
      const item = state.opportunities.find((o) => o.id === id);
      if (item) {
        item.reminderOption = reminderOption;
        item.reminderType = reminderType || item.reminderType || 'Application Follow-up';
        item.reminderDate = reminderDate;
        item.reminderDone = reminderDone;
        saveOpportunities(state.opportunities);
      }
    },
    toggleReminderDone: (state, action) => {
      const item = state.opportunities.find((o) => o.id === action.payload);
      if (item) {
        item.reminderDone = !item.reminderDone;
        saveOpportunities(state.opportunities);
      }
    },
    deleteOpportunity: (state, action) => {
      state.opportunities = state.opportunities.filter((o) => o.id !== action.payload);
      saveOpportunities(state.opportunities);
    },
    trackListingOpportunity: (state, action) => {
      const payload = action.payload;
      const existing = state.opportunities.find(
        (o) =>
          (payload.sourceId && o.sourceId === payload.sourceId) ||
          (o.company.toLowerCase() === (payload.company || '').toLowerCase() &&
            o.role.toLowerCase() === (payload.role || '').toLowerCase())
      );

      if (existing) {
        if (payload.reminderOption && payload.reminderOption !== 'none') {
          existing.reminderOption = payload.reminderOption;
          existing.reminderType = payload.reminderType || existing.reminderType;
          existing.reminderDate = payload.reminderDate || existing.reminderDate;
          existing.reminderDone = false;
        }
        if (payload.interviewNotes) {
          existing.interviewNotes = payload.interviewNotes;
        }
        saveOpportunities(state.opportunities);
        return;
      }

      const newItem = normalizeOpportunity({
        ...payload,
        status: payload.status || 'Applied',
        applicationDate: payload.applicationDate || new Date().toISOString().slice(0, 10)
      });
      state.opportunities.unshift(newItem);
      saveOpportunities(state.opportunities);
    },
    restoreSampleOpportunities: (state) => {
      state.opportunities = initialPlacementOpportunities;
      saveOpportunities(state.opportunities);
    }
  },
  extraReducers: (builder) => {
    builder.addCase(resetAllUserData, (state) => {
      if (typeof window !== 'undefined' && window.localStorage) {
        localStorage.removeItem(STORAGE_KEY);
        localStorage.removeItem('futurepath_placement_opportunities');
      }
      state.opportunities = initialPlacementOpportunities;
    });
  }
});

export const {
  addOpportunity,
  updateOpportunity,
  updateOpportunityStatus,
  setOpportunityReminder,
  toggleReminderDone,
  deleteOpportunity,
  trackListingOpportunity,
  restoreSampleOpportunities
} = placementSlice.actions;

export default placementSlice.reducer;
