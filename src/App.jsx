import { useMemo, useState } from 'react';
import {
  Activity,
  BarChart3,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Flame,
  LineChart,
  ListChecks,
  RotateCcw,
  ShieldAlert,
  Swords,
  Target,
  Trash2,
  Trophy,
  Users
} from 'lucide-react';
import { betweenGamesReview, gradeFields, queueChecklist, roles, weeklyPlan } from './data';

const STORAGE_KEY = 'highEloWinningFormula.v1';

const defaultState = {
  mainRole: 'jungle',
  activeRole: 'jungle',
  checks: {},
  notes: {},
  reviews: []
};

function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? { ...defaultState, ...JSON.parse(saved) } : defaultState;
  } catch {
    return defaultState;
  }
}

function saveState(nextState) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(nextState));
}

function getInitialReview(roleId) {
  return {
    role: roleId,
    champion: '',
    result: 'win',
    matchup: '',
    earlyGrade: '3',
    midGrade: '3',
    objectiveGrade: '3',
    deathReview: '',
    biggestMistake: '',
    bestDecision: '',
    focus: ''
  };
}

export default function App() {
  const [appState, setAppState] = useState(loadState);
  const [reviewForm, setReviewForm] = useState(() => getInitialReview(appState.activeRole));

  const activeRole = roles.find((role) => role.id === appState.activeRole) ?? roles[0];

  function updateState(updater) {
    setAppState((current) => {
      const next = typeof updater === 'function' ? updater(current) : updater;
      saveState(next);
      return next;
    });
  }

  function selectRole(roleId) {
    updateState((current) => ({ ...current, activeRole: roleId }));
    setReviewForm((current) => ({ ...current, role: roleId }));
  }

  function setMainRole(roleId) {
    updateState((current) => ({ ...current, mainRole: roleId, activeRole: roleId }));
    setReviewForm((current) => ({ ...current, role: roleId }));
  }

  function toggleCheck(group, item) {
    const key = `${activeRole.id}:${group}:${item}`;
    updateState((current) => ({
      ...current,
      checks: {
        ...current.checks,
        [key]: !current.checks[key]
      }
    }));
  }

  function toggleGlobalCheck(group, item) {
    const key = `global:${group}:${item}`;
    updateState((current) => ({
      ...current,
      checks: {
        ...current.checks,
        [key]: !current.checks[key]
      }
    }));
  }

  function updateNotes(value) {
    updateState((current) => ({
      ...current,
      notes: {
        ...current.notes,
        [activeRole.id]: value
      }
    }));
  }

  function submitReview(event) {
    event.preventDefault();
    const review = {
      ...reviewForm,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString()
    };
    updateState((current) => ({
      ...current,
      reviews: [review, ...current.reviews].slice(0, 50)
    }));
    setReviewForm(getInitialReview(review.role));
  }

  function clearData() {
    const confirmed = window.confirm('Clear all saved progress, notes, and reviews?');
    if (!confirmed) return;
    localStorage.removeItem(STORAGE_KEY);
    setAppState(defaultState);
    setReviewForm(getInitialReview(defaultState.activeRole));
  }

  const stats = useMemo(() => getReviewStats(appState.reviews), [appState.reviews]);

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark">
            <Trophy size={22} />
          </div>
          <div>
            <p>Masters+ Solo Queue</p>
            <h1>Winning Formula</h1>
          </div>
        </div>

        <div className="role-picker">
          <label htmlFor="main-role">Main Role</label>
          <select id="main-role" value={appState.mainRole} onChange={(event) => setMainRole(event.target.value)}>
            {roles.map((role) => (
              <option key={role.id} value={role.id}>
                {role.name}
              </option>
            ))}
          </select>
        </div>

        <nav className="role-nav" aria-label="Role navigation">
          {roles.map((role) => (
            <button
              key={role.id}
              className={role.id === activeRole.id ? 'active' : ''}
              style={{ '--role-accent': role.accent }}
              onClick={() => selectRole(role.id)}
            >
              <span>{role.name}</span>
              {role.id === appState.mainRole && <small>Main</small>}
            </button>
          ))}
        </nav>

        <div className="source-note">
          <BookOpen size={16} />
          <span>Static guide. Edit strategy content in <strong>src/data.js</strong>.</span>
        </div>
      </aside>

      <main className="main">
        <section className="hero" style={{ '--role-accent': activeRole.accent }}>
          <div>
            <p className="eyebrow">High-elo performance dashboard</p>
            <h2>{activeRole.name} Game Plan</h2>
            <p>{activeRole.primaryWinCondition}</p>
          </div>
          <div className="hero-stat">
            <Target size={28} />
            <span>Current focus</span>
            <strong>{roles.find((role) => role.id === appState.mainRole)?.name} discipline</strong>
          </div>
        </section>

        <section className="grid two">
          <InfoCard icon={<Flame />} title="First 10 Minutes" text={activeRole.early} />
          <InfoCard icon={<Activity />} title="Mid Game" text={activeRole.mid} />
          <InfoCard icon={<Swords />} title="Late Game" text={activeRole.late} />
          <ListCard icon={<Users />} title="Champion Archetypes" items={activeRole.archetypes} />
        </section>

        <section className="grid three">
          <ChecklistCard
            title="Valuable Habits"
            icon={<CheckCircle2 />}
            group="habits"
            items={activeRole.habits}
            checks={appState.checks}
            roleId={activeRole.id}
            onToggle={toggleCheck}
          />
          <ListCard icon={<ShieldAlert />} title="Common Mistakes" items={activeRole.mistakes} />
          <ListCard icon={<BarChart3 />} title="Key Metrics" items={activeRole.metrics} />
        </section>

        <section className="grid two">
          <ListCard icon={<ClipboardCheck />} title="Decision Rules" items={activeRole.rules} ordered />
          <ChecklistCard
            title="In-Game Checklist"
            icon={<ListChecks />}
            group="checklist"
            items={activeRole.checklist}
            checks={appState.checks}
            roleId={activeRole.id}
            onToggle={toggleCheck}
          />
        </section>

        <section className="panel">
          <div className="section-title">
            <div>
              <p className="eyebrow">Personal tracking</p>
              <h3>{activeRole.name} Notes</h3>
            </div>
          </div>
          <textarea
            className="notes"
            value={appState.notes[activeRole.id] ?? ''}
            onChange={(event) => updateNotes(event.target.value)}
            placeholder="Track matchup notes, champion pool rules, review themes, or recurring mistakes..."
          />
        </section>

        <section className="grid dashboard-grid">
          <ImprovementDashboard stats={stats} reviews={appState.reviews} onClear={clearData} />
          <ReviewForm
            form={reviewForm}
            setForm={setReviewForm}
            onSubmit={submitReview}
          />
        </section>

        <section className="grid three">
          <ChecklistCard
            title="Before Queue"
            icon={<Target />}
            group="queue"
            items={queueChecklist}
            checks={appState.checks}
            roleId="global"
            onToggle={toggleGlobalCheck}
          />
          <ChecklistCard
            title="Between Games"
            icon={<RotateCcw />}
            group="between"
            items={betweenGamesReview}
            checks={appState.checks}
            roleId="global"
            onToggle={toggleGlobalCheck}
          />
          <div className="card">
            <div className="card-title">
              <LineChart />
              <h3>Weekly Plan</h3>
            </div>
            <div className="week-list">
              {weeklyPlan.map((item) => (
                <div className="week-item" key={item.day}>
                  <strong>{item.day}</strong>
                  <span>{item.task}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

function InfoCard({ icon, title, text }) {
  return (
    <article className="card">
      <div className="card-title">
        {icon}
        <h3>{title}</h3>
      </div>
      <p>{text}</p>
    </article>
  );
}

function ListCard({ icon, title, items, ordered = false }) {
  const Tag = ordered ? 'ol' : 'ul';
  return (
    <article className="card">
      <div className="card-title">
        {icon}
        <h3>{title}</h3>
      </div>
      <Tag className="strategy-list">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </Tag>
    </article>
  );
}

function ChecklistCard({ title, icon, group, items, checks, roleId, onToggle }) {
  return (
    <article className="card">
      <div className="card-title">
        {icon}
        <h3>{title}</h3>
      </div>
      <div className="checklist">
        {items.map((item) => {
          const key = `${roleId}:${group}:${item}`;
          return (
            <label key={item} className={checks[key] ? 'checked' : ''}>
              <input type="checkbox" checked={Boolean(checks[key])} onChange={() => onToggle(group, item)} />
              <span>{item}</span>
            </label>
          );
        })}
      </div>
    </article>
  );
}

function ReviewForm({ form, setForm, onSubmit }) {
  function updateField(field, value) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  return (
    <form className="panel review-form" onSubmit={onSubmit}>
      <div className="section-title">
        <div>
          <p className="eyebrow">Post-game review</p>
          <h3>Log a Game</h3>
        </div>
        <button className="primary-button" type="submit">
          Save Review
        </button>
      </div>

      <div className="form-grid">
        <Field label="Role Played">
          <select value={form.role} onChange={(event) => updateField('role', event.target.value)}>
            {roles.map((role) => (
              <option key={role.id} value={role.id}>
                {role.name}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Champion">
          <input value={form.champion} onChange={(event) => updateField('champion', event.target.value)} />
        </Field>
        <Field label="Result">
          <select value={form.result} onChange={(event) => updateField('result', event.target.value)}>
            <option value="win">Win</option>
            <option value="loss">Loss</option>
          </select>
        </Field>
        <Field label="Lane Matchup">
          <input value={form.matchup} onChange={(event) => updateField('matchup', event.target.value)} />
        </Field>
        {gradeFields.map((field) => (
          <Field key={field.id} label={field.label}>
            <select value={form[field.id]} onChange={(event) => updateField(field.id, event.target.value)}>
              {[1, 2, 3, 4, 5].map((grade) => (
                <option key={grade} value={grade}>
                  {grade}/5
                </option>
              ))}
            </select>
          </Field>
        ))}
      </div>

      <Field label="Death Review">
        <textarea value={form.deathReview} onChange={(event) => updateField('deathReview', event.target.value)} />
      </Field>
      <Field label="Biggest Mistake">
        <textarea value={form.biggestMistake} onChange={(event) => updateField('biggestMistake', event.target.value)} />
      </Field>
      <Field label="Best Decision">
        <textarea value={form.bestDecision} onChange={(event) => updateField('bestDecision', event.target.value)} />
      </Field>
      <Field label="One Improvement Focus for Next Game">
        <input value={form.focus} onChange={(event) => updateField('focus', event.target.value)} />
      </Field>
    </form>
  );
}

function Field({ label, children }) {
  return (
    <label className="field">
      <span>{label}</span>
      {children}
    </label>
  );
}

function ImprovementDashboard({ stats, reviews, onClear }) {
  return (
    <section className="panel">
      <div className="section-title">
        <div>
          <p className="eyebrow">Improvement dashboard</p>
          <h3>Recent Performance</h3>
        </div>
        <button className="ghost-button" type="button" onClick={onClear}>
          <Trash2 size={16} />
          Clear Data
        </button>
      </div>

      <div className="stat-grid">
        <Stat label="Wins" value={stats.wins} />
        <Stat label="Losses" value={stats.losses} />
        <Stat label="Win Rate" value={`${stats.winRate}%`} />
        <Stat label="Most Common Focus" value={stats.commonFocus || 'None yet'} />
      </div>

      <div className="grade-row">
        {gradeFields.map((field) => (
          <div key={field.id}>
            <span>{field.label.replace(' Grade', '')}</span>
            <strong>{stats.averageGrades[field.id] || '-'}</strong>
          </div>
        ))}
      </div>

      <div className="recent-reviews">
        <h4>Recent Reviews</h4>
        {reviews.length === 0 ? (
          <p className="muted">No reviews saved yet. Log your next game to start seeing patterns.</p>
        ) : (
          reviews.slice(0, 6).map((review) => (
            <article key={review.id} className="review-item">
              <div>
                <strong>
                  {capitalize(review.result)} · {roleName(review.role)} {review.champion && `· ${review.champion}`}
                </strong>
                <span>{new Date(review.createdAt).toLocaleString()}</span>
              </div>
              <p>{review.focus || review.biggestMistake || 'No focus recorded.'}</p>
            </article>
          ))
        )}
      </div>
    </section>
  );
}

function Stat({ label, value }) {
  return (
    <div className="stat">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

function getReviewStats(reviews) {
  const wins = reviews.filter((review) => review.result === 'win').length;
  const losses = reviews.filter((review) => review.result === 'loss').length;
  const total = reviews.length || 0;
  const focusCounts = reviews.reduce((acc, review) => {
    const focus = review.focus.trim().toLowerCase();
    if (!focus) return acc;
    acc[focus] = (acc[focus] ?? 0) + 1;
    return acc;
  }, {});
  const commonFocus =
    Object.entries(focusCounts).sort((a, b) => b[1] - a[1])[0]?.[0] ?? '';

  const averageGrades = gradeFields.reduce((acc, field) => {
    if (!reviews.length) {
      acc[field.id] = '';
      return acc;
    }
    const average =
      reviews.reduce((sum, review) => sum + Number(review[field.id] || 0), 0) / reviews.length;
    acc[field.id] = average.toFixed(1);
    return acc;
  }, {});

  return {
    wins,
    losses,
    winRate: total ? Math.round((wins / total) * 100) : 0,
    commonFocus: commonFocus ? capitalize(commonFocus) : '',
    averageGrades
  };
}

function roleName(roleId) {
  return roles.find((role) => role.id === roleId)?.name ?? roleId;
}

function capitalize(value) {
  return value ? value.charAt(0).toUpperCase() + value.slice(1) : value;
}
