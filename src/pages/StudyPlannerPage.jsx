import React, { useEffect, useMemo, useState } from 'react';
import { useSelector } from 'react-redux';
import { CalendarDays, Check, Circle, Clock3, Plus, Search, Trash2, Pencil, X, BookOpen, Target, ListTodo } from 'lucide-react';
import './StudyPlannerPage.css';

const today = () => new Date().toISOString().slice(0, 10);
const makeId = () => `${Date.now()}-${Math.random().toString(16).slice(2)}`;

export default function StudyPlannerPage() {
  const user = useSelector((state) => state.auth.user);
  const storageKey = `futurepath_study_tasks_${user?.email || user?.id || user?.name || 'student'}`;
  const [tasks, setTasks] = useState(() => {
    try { return JSON.parse(localStorage.getItem(storageKey)) || []; }
    catch { return []; }
  });
  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [form, setForm] = useState({ title: '', subject: '', date: today(), time: '30', priority: 'Medium', notes: '' });

  useEffect(() => {
    try { localStorage.setItem(storageKey, JSON.stringify(tasks)); }
    catch (error) { console.error('Could not save study planner tasks:', error); }
  }, [tasks, storageKey]);

  const completed = tasks.filter((task) => task.completed).length;
  const pending = tasks.length - completed;
  const dueToday = tasks.filter((task) => !task.completed && task.date === today()).length;
  const progress = tasks.length ? Math.round((completed / tasks.length) * 100) : 0;

  const visibleTasks = useMemo(() => tasks
    .filter((task) => filter === 'All' || (filter === 'Completed' ? task.completed : !task.completed))
    .filter((task) => `${task.title} ${task.subject} ${task.notes}`.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => a.date.localeCompare(b.date)), [tasks, filter, search]);

  const resetForm = () => {
    setForm({ title: '', subject: '', date: today(), time: '30', priority: 'Medium', notes: '' });
    setEditingId(null);
    setFormOpen(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!form.title.trim()) return;
    if (editingId) {
      setTasks((current) => current.map((task) => task.id === editingId ? { ...task, ...form, title: form.title.trim() } : task));
    } else {
      setTasks((current) => [...current, { ...form, id: makeId(), title: form.title.trim(), completed: false, createdAt: new Date().toISOString() }]);
    }
    resetForm();
  };

  const editTask = (task) => {
    setForm({ title: task.title, subject: task.subject || '', date: task.date, time: task.time || '30', priority: task.priority || 'Medium', notes: task.notes || '' });
    setEditingId(task.id);
    setFormOpen(true);
  };

  const toggleTask = (id) => setTasks((current) => current.map((task) => task.id === id ? { ...task, completed: !task.completed, completedAt: !task.completed ? new Date().toISOString() : null } : task));
  const deleteTask = (id) => setTasks((current) => current.filter((task) => task.id !== id));

  return (
    <div className="study-planner-page">
      <section className="planner-intro">
        <div>
          <span className="planner-eyebrow">PLAN • LEARN • ACHIEVE</span>
          <h2>Your Study Planner</h2>
          <p>Organise your study sessions, set daily goals and keep track of your learning progress.</p>
        </div>
        <button className="planner-primary-btn" onClick={() => { setEditingId(null); setForm({ title: '', subject: '', date: today(), time: '30', priority: 'Medium', notes: '' }); setFormOpen(true); }}>
          <Plus size={18} /> Add Study Task
        </button>
      </section>

      <section className="planner-stats">
        <article className="planner-stat-card"><span className="planner-stat-icon purple"><ListTodo size={20} /></span><div><small>Total tasks</small><strong>{tasks.length}</strong></div></article>
        <article className="planner-stat-card"><span className="planner-stat-icon green"><Check size={20} /></span><div><small>Completed</small><strong>{completed}</strong></div></article>
        <article className="planner-stat-card"><span className="planner-stat-icon orange"><Clock3 size={20} /></span><div><small>Pending</small><strong>{pending}</strong></div></article>
        <article className="planner-stat-card"><span className="planner-stat-icon blue"><CalendarDays size={20} /></span><div><small>Due today</small><strong>{dueToday}</strong></div></article>
      </section>

      <section className="planner-progress-card">
        <div className="planner-progress-heading"><div><h3><Target size={18} /> Overall progress</h3><p>Keep going! Every completed task brings you closer to your goal.</p></div><strong>{progress}%</strong></div>
        <div className="planner-progress-track"><span style={{ width: `${progress}%` }} /></div>
      </section>

      {formOpen && (
        <div className="planner-modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) resetForm(); }}>
          <form className="planner-form-card" onSubmit={handleSubmit}>
            <div className="planner-form-heading"><div><span className="planner-eyebrow">YOUR LEARNING PLAN</span><h3>{editingId ? 'Edit study task' : 'Add a study task'}</h3></div><button type="button" className="planner-icon-btn" onClick={resetForm} aria-label="Close"><X size={20} /></button></div>
            <label>Task title *<input autoFocus required maxLength="90" placeholder="e.g. Revise React Hooks" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} /></label>
            <div className="planner-form-grid">
              <label>Subject / Topic<input placeholder="e.g. React" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} /></label>
              <label>Due date<input type="date" min={today()} required value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} /></label>
              <label>Study time (minutes)<input type="number" min="5" max="600" value={form.time} onChange={(e) => setForm({ ...form, time: e.target.value })} /></label>
              <label>Priority<select value={form.priority} onChange={(e) => setForm({ ...form, priority: e.target.value })}><option>Low</option><option>Medium</option><option>High</option></select></label>
            </div>
            <label>Notes (optional)<textarea rows="3" maxLength="300" placeholder="Add a small reminder or what you want to cover..." value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} /></label>
            <div className="planner-form-actions"><button type="button" className="planner-secondary-btn" onClick={resetForm}>Cancel</button><button type="submit" className="planner-primary-btn">{editingId ? 'Save changes' : 'Add task'}</button></div>
          </form>
        </div>
      )}

      <section className="planner-task-section">
        <div className="planner-task-heading"><div><h3><BookOpen size={19} /> Your study tasks</h3><p>Manage your upcoming learning sessions.</p></div></div>
        <div className="planner-toolbar">
          <div className="planner-search"><Search size={17} /><input aria-label="Search tasks" placeholder="Search tasks or subjects..." value={search} onChange={(e) => setSearch(e.target.value)} /></div>
          <div className="planner-filters">{['All', 'Pending', 'Completed'].map((item) => <button key={item} className={filter === item ? 'selected' : ''} onClick={() => setFilter(item)}>{item}</button>)}</div>
        </div>
        {visibleTasks.length ? <div className="planner-task-list">{visibleTasks.map((task) => (
          <article className={`planner-task ${task.completed ? 'is-complete' : ''}`} key={task.id}>
            <button className="planner-check-btn" onClick={() => toggleTask(task.id)} aria-label={task.completed ? 'Mark as pending' : 'Mark as completed'}>{task.completed ? <Check size={17} /> : <Circle size={19} />}</button>
            <div className="planner-task-main"><div className="planner-task-title-row"><h4>{task.title}</h4><span className={`planner-priority ${task.priority.toLowerCase()}`}>{task.priority}</span></div>
              <div className="planner-task-meta">{task.subject && <span>{task.subject}</span>}<span><CalendarDays size={13} /> {new Date(`${task.date}T00:00:00`).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</span><span><Clock3 size={13} /> {task.time || 30} min</span></div>
              {task.notes && <p className="planner-task-notes">{task.notes}</p>}
            </div>
            <div className="planner-task-actions"><button onClick={() => editTask(task)} aria-label="Edit task"><Pencil size={16} /></button><button onClick={() => deleteTask(task.id)} aria-label="Delete task"><Trash2 size={16} /></button></div>
          </article>
        ))}</div> : <div className="planner-empty"><span><BookOpen size={25} /></span><h4>{search || filter !== 'All' ? 'No matching tasks found' : 'Your study plan is empty'}</h4><p>{search || filter !== 'All' ? 'Try changing your search or filter.' : 'Add your first study task and start building a consistent learning routine.'}</p>{!search && filter === 'All' && <button className="planner-primary-btn" onClick={() => setFormOpen(true)}><Plus size={17} /> Create first task</button>}</div>}
      </section>
      <p className="planner-storage-note">Your study tasks are saved in this browser and stay available when you return on the same device.</p>
    </div>
  );
}
