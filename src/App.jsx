import { useMemo, useState } from "react";
import "./App.css";

const projects = [
  {
    id: 1,
    name: "Website Redesign",
    description: "Modern responsive website redesign for the company.",
    status: "In Progress",
    progress: 72,
    tasks: 18,
    completed: 13,
    deadline: "Aug 28",
    color: "blue",
  },
  {
    id: 2,
    name: "Mobile App",
    description: "Build a clean and accessible mobile application.",
    status: "In Progress",
    progress: 48,
    tasks: 24,
    completed: 11,
    deadline: "Sep 05",
    color: "purple",
  },
  {
    id: 3,
    name: "Analytics Dashboard",
    description: "Create analytics and reporting dashboard.",
    status: "Completed",
    progress: 100,
    tasks: 15,
    completed: 15,
    deadline: "Aug 20",
    color: "green",
  },
  {
    id: 4,
    name: "AI Assistant",
    description: "Develop an intelligent productivity assistant.",
    status: "Planning",
    progress: 18,
    tasks: 20,
    completed: 4,
    deadline: "Sep 18",
    color: "orange",
  },
];

const tasks = [
  {
    id: 1,
    title: "Design dashboard layout",
    project: "Website Redesign",
    priority: "High",
    status: "Completed",
    due: "Today",
  },
  {
    id: 2,
    title: "Create responsive navigation",
    project: "Website Redesign",
    priority: "High",
    status: "In Progress",
    due: "Tomorrow",
  },
  {
    id: 3,
    title: "Build authentication screen",
    project: "Mobile App",
    priority: "Medium",
    status: "In Progress",
    due: "Aug 26",
  },
  {
    id: 4,
    title: "Connect analytics API",
    project: "Analytics Dashboard",
    priority: "Medium",
    status: "Completed",
    due: "Aug 20",
  },
  {
    id: 5,
    title: "Create AI assistant flow",
    project: "AI Assistant",
    priority: "Low",
    status: "Todo",
    due: "Sep 02",
  },
  {
    id: 6,
    title: "Test mobile responsiveness",
    project: "Mobile App",
    priority: "High",
    status: "Todo",
    due: "Aug 30",
  },
];

function App() {
  const [activePage, setActivePage] = useState("Dashboard");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [showProfile, setShowProfile] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      const matchesSearch =
        task.title.toLowerCase().includes(search.toLowerCase()) ||
        task.project.toLowerCase().includes(search.toLowerCase());

      const matchesFilter =
        filter === "All" || task.status === filter;

      return matchesSearch && matchesFilter;
    });
  }, [search, filter]);

  const navigation = [
    { name: "Dashboard", icon: "⌂" },
    { name: "Projects", icon: "▣" },
    { name: "Tasks", icon: "✓" },
    { name: "Progress", icon: "◔" },
  ];

  const changePage = (page) => {
    setActivePage(page);
    setMobileMenu(false);
  };

  return (
    <div className="app">
      {/* SIDEBAR */}
      <aside className={`sidebar ${mobileMenu ? "open" : ""}`}>
        <div className="brand">
          <div className="brand-logo">D</div>
          <div>
            <h2>DevFlow</h2>
            <span>Productivity</span>
          </div>
        </div>

        <nav className="navigation">
          <p className="nav-label">MAIN MENU</p>

          {navigation.map((item) => (
            <button
              key={item.name}
              className={`nav-item ${
                activePage === item.name ? "active" : ""
              }`}
              onClick={() => changePage(item.name)}
            >
              <span className="nav-icon">{item.icon}</span>
              {item.name}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="help-box">
            <div className="help-icon">?</div>
            <div>
              <strong>Need help?</strong>
              <span>Check our documentation</span>
            </div>
          </div>

          <button
            className="profile-mini"
            onClick={() => setShowProfile(true)}
          >
            <div className="avatar">NA</div>
            <div className="profile-info">
              <strong>Nayana</strong>
              <span>Developer</span>
            </div>
            <span>⋮</span>
          </button>
        </div>
      </aside>

      {/* MAIN */}
      <main className="main">
        {/* HEADER */}
        <header className="header">
          <button
            className="mobile-menu-button"
            onClick={() => setMobileMenu(!mobileMenu)}
          >
            ☰
          </button>

          <div className="page-title">
            <h1>{activePage}</h1>
            <p>
              {activePage === "Dashboard"
                ? "Welcome back! Here's your productivity overview."
                : `Manage your ${activePage.toLowerCase()} efficiently.`}
            </p>
          </div>

          <div className="header-actions">
            <div className="search-box">
              <span>⌕</span>
              <input
                type="text"
                placeholder="Search tasks..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <button
              className="notification"
              title="Notifications"
            >
              ♢
              <span className="notification-dot"></span>
            </button>

            <button
              className="header-avatar"
              onClick={() => setShowProfile(true)}
            >
              NA
            </button>
          </div>
        </header>

        {/* DASHBOARD */}
        {activePage === "Dashboard" && (
          <>
            {/* WELCOME */}
            <section className="welcome-card">
              <div>
                <span className="welcome-label">OVERVIEW</span>
                <h2>Good morning, Nayana 👋</h2>
                <p>
                  You have 8 tasks remaining this week. Keep up the
                  great work!
                </p>
              </div>

              <div className="welcome-progress">
                <div className="progress-circle">
                  <strong>68%</strong>
                </div>
                <span>Weekly goal</span>
              </div>
            </section>

            {/* STAT CARDS */}
            <section className="stats-grid">
              <div className="stat-card">
                <div className="stat-top">
                  <div className="stat-icon blue-icon">▣</div>
                  <span className="trend positive">+12%</span>
                </div>
                <p>Active Projects</p>
                <h3>4</h3>
                <span className="stat-description">
                  Compared to last month
                </span>
              </div>

              <div className="stat-card">
                <div className="stat-top">
                  <div className="stat-icon purple-icon">✓</div>
                  <span className="trend positive">+8%</span>
                </div>
                <p>Completed Tasks</p>
                <h3>43</h3>
                <span className="stat-description">
                  This month
                </span>
              </div>

              <div className="stat-card">
                <div className="stat-top">
                  <div className="stat-icon orange-icon">◔</div>
                  <span className="trend positive">+5%</span>
                </div>
                <p>Productivity</p>
                <h3>86%</h3>
                <span className="stat-description">
                  Your average score
                </span>
              </div>

              <div className="stat-card">
                <div className="stat-top">
                  <div className="stat-icon green-icon">★</div>
                  <span className="trend">Excellent</span>
                </div>
                <p>Focus Time</p>
                <h3>32h</h3>
                <span className="stat-description">
                  This week
                </span>
              </div>
            </section>

            {/* PROJECTS */}
            <section className="section">
              <div className="section-heading">
                <div>
                  <h2>Active Projects</h2>
                  <p>Track your current development work</p>
                </div>

                <button
                  className="view-all"
                  onClick={() => changePage("Projects")}
                >
                  View all →
                </button>
              </div>

              <div className="project-grid">
                {projects.map((project) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                  />
                ))}
              </div>
            </section>

            {/* TASKS */}
            <section className="section">
              <div className="section-heading">
                <div>
                  <h2>Recent Tasks</h2>
                  <p>Stay on top of your daily work</p>
                </div>

                <button
                  className="view-all"
                  onClick={() => changePage("Tasks")}
                >
                  View all →
                </button>
              </div>

              <TaskTable
                filteredTasks={filteredTasks.slice(0, 5)}
              />
            </section>
          </>
        )}

        {/* PROJECTS PAGE */}
        {activePage === "Projects" && (
          <section className="page-section">
            <div className="section-heading">
              <div>
                <h2>All Projects</h2>
                <p>Manage and monitor your projects</p>
              </div>

              <button className="primary-button">
                + New Project
              </button>
            </div>

            <div className="project-grid">
              {projects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                />
              ))}
            </div>
          </section>
        )}

        {/* TASKS PAGE */}
        {activePage === "Tasks" && (
          <section className="page-section">
            <div className="section-heading">
              <div>
                <h2>All Tasks</h2>
                <p>Search, filter and manage your tasks</p>
              </div>

              <button className="primary-button">
                + Add Task
              </button>
            </div>

            <div className="task-controls">
              <div className="filter-buttons">
                {["All", "Todo", "In Progress", "Completed"].map(
                  (item) => (
                    <button
                      key={item}
                      className={
                        filter === item ? "filter-active" : ""
                      }
                      onClick={() => setFilter(item)}
                    >
                      {item}
                    </button>
                  )
                )}
              </div>
            </div>

            {filteredTasks.length > 0 ? (
              <TaskTable filteredTasks={filteredTasks} />
            ) : (
              <EmptyState />
            )}
          </section>
        )}

        {/* PROGRESS PAGE */}
        {activePage === "Progress" && (
          <section className="page-section">
            <div className="section-heading">
              <div>
                <h2>Progress Overview</h2>
                <p>Monitor your development performance</p>
              </div>
            </div>

            <div className="progress-layout">
              <div className="large-progress-card">
                <span>Overall Productivity</span>
                <div className="big-number">86%</div>

                <div className="large-progress">
                  <div style={{ width: "86%" }}></div>
                </div>

                <p>
                  You're performing better than 78% of your
                  previous weeks.
                </p>
              </div>

              <div className="progress-list">
                {projects.map((project) => (
                  <div className="progress-item" key={project.id}>
                    <div className="progress-item-heading">
                      <strong>{project.name}</strong>
                      <span>{project.progress}%</span>
                    </div>

                    <div className="progress-bar">
                      <div
                        className={`bar-${project.color}`}
                        style={{
                          width: `${project.progress}%`,
                        }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>

      {/* PROFILE MODAL */}
      {showProfile && (
        <div
          className="modal-overlay"
          onClick={() => setShowProfile(false)}
        >
          <div
            className="profile-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="close-modal"
              onClick={() => setShowProfile(false)}
            >
              ×
            </button>

            <div className="large-avatar">NA</div>
            <h2>Nayana</h2>
            <p>Frontend Developer</p>

            <div className="profile-details">
              <div>
                <span>Email</span>
                <strong>developer@example.com</strong>
              </div>

              <div>
                <span>Projects</span>
                <strong>4 Active</strong>
              </div>

              <div>
                <span>Tasks completed</span>
                <strong>43</strong>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <div className="project-card-top">
        <div className={`project-icon ${project.color}`}>
          {project.name.charAt(0)}
        </div>

        <span
          className={`status ${
            project.status === "Completed"
              ? "status-completed"
              : project.status === "Planning"
              ? "status-planning"
              : "status-progress"
          }`}
        >
          {project.status}
        </span>
      </div>

      <h3>{project.name}</h3>

      <p className="project-description">
        {project.description}
      </p>

      <div className="project-progress-heading">
        <span>Progress</span>
        <strong>{project.progress}%</strong>
      </div>

      <div className="progress-bar">
        <div
          className={`bar-${project.color}`}
          style={{ width: `${project.progress}%` }}
        ></div>
      </div>

      <div className="project-footer">
        <span>
          ✓ {project.completed}/{project.tasks} tasks
        </span>
        <span>◷ {project.deadline}</span>
      </div>
    </article>
  );
}

function TaskTable({ filteredTasks }) {
  return (
    <div className="task-table-wrapper">
      <table className="task-table">
        <thead>
          <tr>
            <th>Task</th>
            <th>Project</th>
            <th>Priority</th>
            <th>Status</th>
            <th>Due</th>
          </tr>
        </thead>

        <tbody>
          {filteredTasks.map((task) => (
            <tr key={task.id}>
              <td>
                <div className="task-name">
                  <div
                    className={`task-check ${
                      task.status === "Completed"
                        ? "checked"
                        : ""
                    }`}
                  >
                    {task.status === "Completed" ? "✓" : ""}
                  </div>

                  <strong>{task.title}</strong>
                </div>
              </td>

              <td>{task.project}</td>

              <td>
                <span
                  className={`priority priority-${task.priority.toLowerCase()}`}
                >
                  {task.priority}
                </span>
              </td>

              <td>
                <span className="task-status">
                  {task.status}
                </span>
              </td>

              <td>{task.due}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function EmptyState() {
  return (
    <div className="empty-state">
      <div className="empty-icon">⌕</div>
      <h3>No tasks found</h3>
      <p>
        We couldn't find any tasks matching your search or
        filter.
      </p>
    </div>
  );
}

export default App;