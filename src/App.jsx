import React from "react";
import { useEffect, useMemo, useReducer, useState } from "react";
import {
  LayoutDashboard, ListChecks, UserRound, Moon, Sun, Plus, Check,
  ClipboardList, CircleCheck, Clock3, TrendingUp, ArrowUpRight,
  Trash2, Pencil, X, Save, RotateCcw, Minus, Sparkles, CalendarDays,
  MoreHorizontal, Mail, User, ChevronRight
} from "lucide-react";

const starterTasks = [
  { id: 1, title: "Learn React fundamentals", category: "React", description: "Revise components, props and JSX.", done: false },
  { id: 2, title: "Practice JavaScript concepts", category: "JavaScript", description: "Work on arrays, objects and functions.", done: false },
  { id: 3, title: "Build a mini project", category: "Personal", description: "Apply what you learned in a small project.", done: false }
];

function taskReducer(state, action) {
  switch (action.type) {
    case "TOGGLE":
      return state.map(task => task.id === action.id ? { ...task, done: !task.done } : task);
    case "ADD":
      return [{ ...action.task, id: Date.now(), done: false }, ...state];
    case "DELETE":
      return state.filter(task => task.id !== action.id);
    case "EDIT":
      return state.map(task => task.id === action.task.id ? { ...task, ...action.task } : task);
    case "LOAD":
      return action.tasks;
    default:
      return state;
  }
}

function readStorage(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch {
    return fallback;
  }
}

const initialProfile = { name: "Rishi", email: "rishi@example.com" };

export default function App() {
  // React State Management: useReducer manages the complete task collection.
  const [tasks, dispatch] = useReducer(
    taskReducer,
    null,
    () => readStorage("planora_tasks", starterTasks)
  );

  // useState manages counter, profile form, page navigation and appearance.
  const [counter, setCounter] = useState(0);
  const [page, setPage] = useState("Dashboard");
  const [darkMode, setDarkMode] = useState(() => readStorage("planora_dark", false));
  const [profile, setProfile] = useState(() => readStorage("planora_profile", initialProfile));
  const [draftProfile, setDraftProfile] = useState(profile);
  const [savedMessage, setSavedMessage] = useState("All changes saved");
  const [showTaskForm, setShowTaskForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [taskForm, setTaskForm] = useState({ title: "", category: "React", description: "" });
  const [filter, setFilter] = useState("All");

  useEffect(() => localStorage.setItem("planora_tasks", JSON.stringify(tasks)), [tasks]);
  useEffect(() => localStorage.setItem("planora_profile", JSON.stringify(profile)), [profile]);
  useEffect(() => localStorage.setItem("planora_dark", JSON.stringify(darkMode)), [darkMode]);

  const total = tasks.length;
  const completed = tasks.filter(task => task.done).length;
  const pending = total - completed;
  const progress = total ? Math.round((completed / total) * 100) : 0;

  const categoryCounts = useMemo(() => {
    return ["React", "JavaScript", "Personal"].map(category => ({
      category,
      count: tasks.filter(task => task.category === category).length
    }));
  }, [tasks]);

  const visibleTasks = tasks.filter(task => {
    if (filter === "Completed") return task.done;
    if (filter === "Pending") return !task.done;
    return true;
  });

  function openAddTask() {
    setEditingTask(null);
    setTaskForm({ title: "", category: "React", description: "" });
    setShowTaskForm(true);
  }

  function openEditTask(task) {
    setEditingTask(task);
    setTaskForm({ title: task.title, category: task.category, description: task.description || "" });
    setShowTaskForm(true);
  }

  function submitTask(event) {
    event.preventDefault();
    if (!taskForm.title.trim()) return;
    if (editingTask) dispatch({ type: "EDIT", task: { ...taskForm, id: editingTask.id } });
    else dispatch({ type: "ADD", task: taskForm });
    setShowTaskForm(false);
  }

  function saveProfile(event) {
    event.preventDefault();
    setProfile({ name: draftProfile.name.trim() || "Student", email: draftProfile.email.trim() });
    setSavedMessage("Profile changes saved");
  }

  function discardProfile() {
    setDraftProfile(profile);
    setSavedMessage("Unsaved changes discarded");
  }

  return (
    <div className={`app-shell ${darkMode ? "dark" : ""}`}>
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark">P</div>
          <span>Planora</span>
        </div>

        <div className="nav-label">WORKSPACE</div>
        <nav className="navigation">
          <button className={`nav-link ${page === "Dashboard" ? "active" : ""}`} onClick={() => setPage("Dashboard")}>
            <LayoutDashboard size={19} /> <span>Dashboard</span>
          </button>
          <button className={`nav-link ${page === "My Tasks" ? "active" : ""}`} onClick={() => setPage("My Tasks")}>
            <ListChecks size={19} /> <span>My Tasks</span>
          </button>
          <button className={`nav-link ${page === "My Profile" ? "active" : ""}`} onClick={() => { setDraftProfile(profile); setPage("My Profile"); }}>
            <UserRound size={19} /> <span>My Profile</span>
          </button>
        </nav>

        <div className="sidebar-bottom">
          <button className="theme-toggle" onClick={() => setDarkMode(value => !value)}>
            {darkMode ? <Sun size={19} /> : <Moon size={19} />}
            <span>{darkMode ? "Light appearance" : "Dark appearance"}</span>
          </button>
          <div className="sidebar-user">
            <div className="avatar">{(profile.name || "S").charAt(0).toUpperCase()}</div>
            <div className="user-copy"><strong>{profile.name}</strong><span>Student</span></div>
            <button className="icon-button user-edit" title="Edit profile" onClick={() => { setDraftProfile(profile); setPage("My Profile"); }}><Pencil size={15}/></button>
          </div>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <div className="breadcrumb"><span>Workspace</span><span className="slash">/</span><strong>{page}</strong></div>
          <div className="topbar-right"><span className="saved-indicator"><i></i>{savedMessage}</span><div className="avatar small-avatar">{(profile.name || "S").charAt(0).toUpperCase()}</div></div>
        </header>

        <div className="page-content">
          {page === "Dashboard" && (
            <>
              <section className="welcome-row">
                <div>
                  <div className="eyebrow">OVERVIEW</div>
                  <h1>Good to see you, {profile.name || "there"}!</h1>
                  <p>Here's what's happening with your work today.</p>
                </div>
                <button className="primary-button" onClick={openAddTask}><Plus size={18}/> Add new task</button>
              </section>

              <Stats total={total} completed={completed} pending={pending} progress={progress} />

              <section className="dashboard-grid">
                <div className="panel progress-panel">
                  <div className="panel-heading">
                    <div><h2>Your progress</h2><p>Keep moving forward.</p></div>
                    <strong className="progress-number">{progress}%</strong>
                  </div>
                  <div className="progress-track"><div className="progress-fill" style={{ width: `${progress}%` }} /></div>
                  <div className="progress-labels"><span>{completed} completed</span><span>{pending} remaining</span></div>
                  <div className="progress-note"><Sparkles size={17}/>{progress === 100 && total > 0 ? "Amazing work! You've completed everything." : "Small steps every day lead to big results."}</div>
                </div>

                <div className="panel summary-panel">
                  <div className="panel-heading"><div><h2>Task summary</h2><p>Your current workload.</p></div></div>
                  <div className="category-list">
                    {categoryCounts.map(item => (
                      <div className="category-row" key={item.category}>
                        <span className={`category-dot ${item.category.toLowerCase()}`}></span>
                        <span>{item.category}</span><strong>{item.count}</strong>
                      </div>
                    ))}
                  </div>
                  <button className="text-link" onClick={() => setPage("My Tasks")}>View all tasks <ChevronRight size={16}/></button>
                </div>
              </section>

              <section className="panel counter-panel">
                <div className="counter-heading"><div><span className="eyebrow">REACT STATE MANAGEMENT</span><h2>Interactive counter</h2><p>Built with React's <code>useState</code> hook. Every click updates the state and re-renders the value.</p></div><div className="counter-icon"><TrendingUp size={22}/></div></div>
                <div className="counter-value">{counter}</div>
                <div className="counter-actions">
                  <button className="primary-button" onClick={() => setCounter(value => value + 1)}><Plus size={17}/> Increase</button>
                  <button className="secondary-button" onClick={() => setCounter(value => value - 1)}><Minus size={17}/> Decrease</button>
                  <button className="secondary-button" onClick={() => setCounter(0)}><RotateCcw size={16}/> Reset</button>
                  <button className="secondary-button" onClick={() => setCounter(value => value + 3)}>Increase by 3</button>
                </div>
              </section>

              <section className="panel recent-panel">
                <div className="section-heading"><div><h2>Recent tasks</h2><p>Your latest tasks at a glance.</p></div><button className="text-link" onClick={() => setPage("My Tasks")}>See all <ChevronRight size={16}/></button></div>
                <TaskList tasks={tasks.slice(0, 3)} dispatch={dispatch} onEdit={openEditTask}/>
              </section>
            </>
          )}

          {page === "My Tasks" && (
            <section className="tasks-page">
              <div className="welcome-row tasks-welcome"><div><div className="eyebrow">YOUR WORKSPACE</div><h1>My Tasks</h1><p>Stay focused. One task at a time.</p></div><button className="primary-button" onClick={openAddTask}><Plus size={18}/> Add new task</button></div>
              <Stats total={total} completed={completed} pending={pending} progress={progress}/>
              <div className="panel task-manager">
                <div className="section-heading"><div><h2>Task checklist</h2><p>Tick a checkbox to update your progress automatically.</p></div><span className="task-count">{pending} left</span></div>
                <div className="filter-tabs">{["All", "Pending", "Completed"].map(item => <button key={item} className={filter === item ? "selected" : ""} onClick={() => setFilter(item)}>{item}</button>)}</div>
                <TaskList tasks={visibleTasks} dispatch={dispatch} onEdit={openEditTask}/>
                {visibleTasks.length === 0 && <div className="empty-state"><ClipboardList size={32}/><strong>No tasks here</strong><span>Add a task or choose another filter.</span></div>}
              </div>
              <section className="panel counter-panel compact-counter">
                <div className="counter-heading"><div><span className="eyebrow">PRACTICE useState</span><h2>Counter</h2><p>Try updating a value using React state.</p></div></div>
                <div className="counter-value">{counter}</div>
                <div className="counter-actions">
                  <button className="primary-button" onClick={() => setCounter(v => v + 1)}><Plus size={17}/> Increase</button>
                  <button className="secondary-button" onClick={() => setCounter(v => v - 1)}><Minus size={17}/> Decrease</button>
                  <button className="secondary-button" onClick={() => setCounter(0)}><RotateCcw size={16}/> Reset</button>
                  <button className="secondary-button" onClick={() => setCounter(v => v + 3)}>Increase by 3</button>
                </div>
              </section>
            </section>
          )}

          {page === "My Profile" && (
            <section className="profile-page">
              <div className="eyebrow">ACCOUNT SETTINGS</div><h1>My Profile</h1><p className="page-subtitle">Manage your personal information.</p>
              <div className="panel profile-card">
                <div className="profile-cover"><div className="profile-avatar">{(profile.name || "S").charAt(0).toUpperCase()}</div></div>
                <form className="profile-form" onSubmit={saveProfile}>
                  <div className="profile-form-title"><h2>Personal details</h2><span>Update your name and email address below.</span></div>
                  <label>Full name</label>
                  <div className="input-wrap"><User size={18}/><input value={draftProfile.name} onChange={e => setDraftProfile({ ...draftProfile, name: e.target.value })} placeholder="Enter your name" required/></div>
                  <label>Email address</label>
                  <div className="input-wrap"><Mail size={18}/><input type="email" value={draftProfile.email} onChange={e => setDraftProfile({ ...draftProfile, email: e.target.value })} placeholder="Enter your email" required/></div>
                  <div className="form-actions"><button type="button" className="secondary-button" onClick={discardProfile}><X size={16}/> Discard changes</button><button type="submit" className="primary-button"><Save size={16}/> Save changes</button></div>
                </form>
              </div>
            </section>
          )}
        </div>
        <footer className="footer">Planora <span>·</span> React State Management Lab</footer>
      </main>

      {showTaskForm && (
        <div className="modal-backdrop" onMouseDown={e => { if (e.target === e.currentTarget) setShowTaskForm(false); }}>
          <form className="task-modal" onSubmit={submitTask}>
            <div className="modal-heading"><div><span className="eyebrow">{editingTask ? "UPDATE TASK" : "NEW TASK"}</span><h2>{editingTask ? "Edit task" : "Create a task"}</h2></div><button type="button" className="icon-button" onClick={() => setShowTaskForm(false)}><X size={20}/></button></div>
            <label>Task name</label><input className="text-input" autoFocus value={taskForm.title} onChange={e => setTaskForm({ ...taskForm, title: e.target.value })} placeholder="e.g. Complete React assignment" required/>
            <label>Category</label><select className="text-input" value={taskForm.category} onChange={e => setTaskForm({ ...taskForm, category: e.target.value })}><option>React</option><option>JavaScript</option><option>Personal</option></select>
            <label>Description <span className="optional">(optional)</span></label><textarea className="text-input" rows="3" value={taskForm.description} onChange={e => setTaskForm({ ...taskForm, description: e.target.value })} placeholder="Add a short note about this task..."/>
            <div className="form-actions"><button type="button" className="secondary-button" onClick={() => setShowTaskForm(false)}>Cancel</button><button className="primary-button" type="submit"><Plus size={16}/>{editingTask ? "Save task" : "Add task"}</button></div>
          </form>
        </div>
      )}
    </div>
  );
}

function Stats({ total, completed, pending, progress }) {
  const cards = [
    { label: "Total tasks", value: total, note: "All your tasks", icon: ClipboardList, color: "purple" },
    { label: "Completed", value: completed, note: "Successfully finished", icon: CircleCheck, color: "green" },
    { label: "Pending", value: pending, note: "Waiting for you", icon: Clock3, color: "orange" },
    { label: "Progress", value: `${progress}%`, note: "Completion rate", icon: ArrowUpRight, color: "blue" }
  ];
  return <section className="stats-grid">{cards.map(card => {
    const Icon = card.icon;
    return <div className="stat-card" key={card.label}><div className={`stat-icon ${card.color}`}><Icon size={22}/></div><div className="stat-copy"><span>{card.label}</span><strong>{card.value}</strong><small>{card.note}</small></div></div>;
  })}</section>;
}

function TaskList({ tasks, dispatch, onEdit }) {
  return <div className="task-list">{tasks.map(task => (
    <div className={`task-row ${task.done ? "is-done" : ""}`} key={task.id}>
      <label className="custom-check"><input type="checkbox" checked={task.done} onChange={() => dispatch({ type: "TOGGLE", id: task.id })}/><span className="checkmark"><Check size={14}/></span></label>
      <div className="task-main"><strong>{task.title}</strong><span>{task.description || "No description added."}</span></div>
      <span className={`task-tag ${task.category.toLowerCase()}`}>{task.category}</span>
      <span className={`status-pill ${task.done ? "done" : "waiting"}`}>{task.done ? "Completed" : "Pending"}</span>
      <div className="task-actions"><button className="icon-button" title="Edit task" onClick={() => onEdit(task)}><Pencil size={16}/></button><button className="icon-button delete-button" title="Delete task" onClick={() => dispatch({ type: "DELETE", id: task.id })}><Trash2 size={16}/></button></div>
    </div>
  ))}</div>;
}