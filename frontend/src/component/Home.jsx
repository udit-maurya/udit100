import { useState, useEffect } from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";   
import ProjectBoard from "./ProjectBoard";
import Settings from "./Settings";
import Team from "./Team";       
import Dashboard from "./Dashboard";

function Home({ onLogout }) {   // ✅ RECEIVE LOGOUT

  const [activePage, setActivePage] = useState("Dashboard");
  const [projects, setProjects] = useState([]);
  const [darkMode, setDarkMode] = useState(false);
  const [team, setTeam] = useState([]);
  const [history, setHistory] = useState([]);

  useEffect(() => {
    document.body.classList.toggle("dark", darkMode);
  }, [darkMode]);

  const logHistory = (action) => {
    const newEntry = {
      id: Date.now(),
      action,
      time: new Date().toLocaleTimeString()
    };

    setHistory(prev => [newEntry, ...prev].slice(0, 10));
  };

  /* PROJECT FUNCTIONS */
  const addProject = (name) => {
    const newProject = {
      id: Date.now(),
      name,
      tasks: []
    };

    logHistory(`Project "${name}" created`);
    setProjects(prev => [...prev, newProject]);
  };

  const addTask = (projectId, taskName) => {
    const project = projects.find(p => p.id === projectId);

    logHistory(`Task "${taskName}" added to ${project.name}`);

    setProjects(prev =>
      prev.map(project =>
        project.id === projectId
          ? {
              ...project,
              tasks: [
                ...project.tasks,
                {
                  id: Date.now(),
                  name: taskName,
                  status: "Todo",
                  assignedTo: null
                }
              ]
            }
          : project
      )
    );
  };

  const updateTaskStatus = (projectId, taskId, status) => {
    setProjects(prev =>
      prev.map(project =>
        project.id === projectId
          ? {
              ...project,
              tasks: project.tasks.map(task => {
                if (task.id === taskId) {
                  logHistory(`Task "${task.name}" → ${status}`);
                  return { ...task, status };
                }
                return task;
              })
            }
          : project
      )
    );
  };

  const assignTask = (projectId, taskId, memberName) => {
    setProjects(prev =>
      prev.map(project =>
        project.id === projectId
          ? {
              ...project,
              tasks: project.tasks.map(task => {
                if (task.id === taskId) {
                  logHistory(`"${task.name}" assigned to ${memberName}`);
                  return { ...task, assignedTo: memberName };
                }
                return task;
              })
            }
          : project
      )
    );
  };

  /* TEAM FUNCTIONS */
  const addMember = (name, role) => {
    const newMember = {
      id: Date.now(),
      name,
      role
    };

    logHistory(`${name} joined the team`);
    setTeam(prev => [...prev, newMember]);
  };

  const removeMember = (id) => {
    const member = team.find(m => m.id === id);

    logHistory(`${member.name} removed from team`);
    setTeam(prev => prev.filter(member => member.id !== id));
  };

  return (
    <div className="dashboard">
      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
      />

      <div className="main">
        <Header title={activePage} />

        {activePage === "Dashboard" && (
          <Dashboard projects={projects} team={team} />
        )}

        {activePage === "Projects" && (
          <ProjectBoard
            projects={projects}
            team={team}
            addProject={addProject}
            addTask={addTask}
            updateTaskStatus={updateTaskStatus}
            assignTask={assignTask}
          />
        )}

        {activePage === "Tasks" && (
          <div className="card">
            <h2>Recent Activity 📊</h2>

            {history.length === 0 ? (
              <p>No activity yet</p>
            ) : (
              history.map(item => (
                <div key={item.id} className="history-item">
                  <p>{item.action}</p>
                  <small>{item.time}</small>
                </div>
              ))
            )}
          </div>
        )}

        {activePage === "Team" && (
          <Team
            team={team}
            addMember={addMember}
            removeMember={removeMember}
          />
        )}

        {activePage === "Settings" && (
          <Settings
            darkMode={darkMode}
            setDarkMode={setDarkMode}
            onLogout={onLogout}     // ✅ LOGOUT CONNECTED 🔥
          />
        )}
      </div>
    </div>
  );
}

export default Home;