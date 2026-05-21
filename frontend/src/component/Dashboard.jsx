function Dashboard({ projects = [], team = [] }) {

  const allTasks = projects.flatMap(project => project.tasks || []);

  const completed = allTasks.filter(task => task.status === "Done").length;
  const inProgress = allTasks.filter(task => task.status === "In Progress").length;
  const todo = allTasks.filter(task => task.status === "Todo").length;

  const total = allTasks.length || 1;

  const completedPercent = Math.round((completed / total) * 100);
  const progressPercent = Math.round((inProgress / total) * 100);
  const todoPercent = Math.round((todo / total) * 100);

  const radius = 70;
  const circumference = 2 * Math.PI * radius;

  const completedStroke = (completed / total) * circumference;
  const progressStroke = (inProgress / total) * circumference;
  const todoStroke = (todo / total) * circumference;

  return (
    <>
      {/* ✅ YOUR ORIGINAL GRID (UNCHANGED) */}

      <div className="dashboard-grid">

        <div className="stat-card projects">
          <h3>{projects.length}</h3>
          <p>Total Projects</p>
        </div>

        <div className="stat-card completed">
          <h3>{completed}</h3>
          <p>Completed</p>
        </div>

        <div className="stat-card progress">
          <h3>{inProgress}</h3>
          <p>In Progress</p>
        </div>

        <div className="stat-card todo">
          <h3>{todo}</h3>
          <p>Not Started</p>
        </div>

        <div className="stat-card team">
          <h3>{team.length}</h3>
          <p>Team Members</p>
        </div>

      </div>

      {/* ✅ ADD-ON FEATURE → Circular Chart */}

      <div className="chart-card">
        <h2>Overall Work Progress</h2>

        <div className="chart-wrapper">
          <svg width="200" height="200">

            {/* Background */}
            <circle
              cx="100"
              cy="100"
              r={radius}
              stroke="#1e293b"
              strokeWidth="18"
              fill="none"
            />

            {/* Completed */}
            <circle
              cx="100"
              cy="100"
              r={radius}
              stroke="#10b981"
              strokeWidth="18"
              fill="none"
              strokeDasharray={`${completedStroke} ${circumference}`}
              strokeLinecap="round"
              transform="rotate(-90 100 100)"
            />

            {/* In Progress */}
            <circle
              cx="100"
              cy="100"
              r={radius}
              stroke="#f59e0b"
              strokeWidth="18"
              fill="none"
              strokeDasharray={`${progressStroke} ${circumference}`}
              strokeDashoffset={-completedStroke}
              strokeLinecap="round"
              transform="rotate(-90 100 100)"
            />

            {/* Todo */}
            <circle
              cx="100"
              cy="100"
              r={radius}
              stroke="#ef4444"
              strokeWidth="18"
              fill="none"
              strokeDasharray={`${todoStroke} ${circumference}`}
              strokeDashoffset={-(completedStroke + progressStroke)}
              strokeLinecap="round"
              transform="rotate(-90 100 100)"
            />

            {/* Center Label */}
            <text
              x="50%"
              y="50%"
              textAnchor="middle"
              dy=".3em"
              className="chart-label"
            >
              {completedPercent}%
            </text>

          </svg>
        </div>

        <div className="chart-legend">
          <span><b style={{color:"#10b981"}}>●</b> Done ({completedPercent}%)</span>
          <span><b style={{color:"#f59e0b"}}>●</b> Progress ({progressPercent}%)</span>
          <span><b style={{color:"#ef4444"}}>●</b> Todo ({todoPercent}%)</span>
        </div>
      </div>
    </>
  );
}

export default Dashboard;