import { useState, useEffect } from "react";
import "./App.css";

import Login from "./component/Login";
import Register from "./component/Register";   
import Home from "./component/Home";

function App() {

  /* ✅ PAGE CONTROL (login / register) */
  const [page, setPage] = useState("login");

  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const [projects, setProjects] = useState([
    {
      id: 1,
      name: "Marketing Launch",
      tasks: [
        { id: 101, name: "Design Assets", status: "Done", assignedTo: "Admin" }
      ]
    }
  ]);

  const [team, setTeam] = useState([
    { id: 1, name: "Admin", role: "Project Manager" }
  ]);

  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    document.body.className = darkMode ? "dark" : "";
  }, [darkMode]);


  const handleLogin = () => {
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
  };


  const addProject = (name) => {
    setProjects(prev => [
      ...prev,
      { id: Date.now(), name, tasks: [] }
    ]);
  };

  const removeProject = (projectId) => {
    setProjects(prev => prev.filter(p => p.id !== projectId));
  };


  const addTask = (projectId, taskName) => {
    setProjects(prev =>
      prev.map(project =>
        project.id === projectId
          ? {
              ...project,
              tasks: [
                ...project.tasks,
                { id: Date.now(), name: taskName, status: "Todo" }
              ]
            }
          : project
      )
    );
  };

  const removeTask = (projectId, taskId) => {
    setProjects(prev =>
      prev.map(project =>
        project.id === projectId
          ? {
              ...project,
              tasks: project.tasks.filter(task => task.id !== taskId)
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
              tasks: project.tasks.map(task =>
                task.id === taskId ? { ...task, status } : task
              )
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
              tasks: project.tasks.map(task =>
                task.id === taskId ? { ...task, assignedTo: memberName } : task
              )
            }
          : project
      )
    );
  };


  if (isLoggedIn) {
    return (
      <Home
        projects={projects}
        team={team}
        darkMode={darkMode}
        setDarkMode={setDarkMode}

        addProject={addProject}
        removeProject={removeProject}

        addTask={addTask}
        removeTask={removeTask}
        updateTaskStatus={updateTaskStatus}
        assignTask={assignTask}

        onLogout={handleLogout}
      />
    );
  }

  return (
    <>
      {page === "login" && (
        <Login
          onLogin={handleLogin}
          onSwitchToRegister={() => setPage("register")} 
        />
      )}

      {page === "register" && (
        <Register
          onSwitchToLogin={() => setPage("login")}        
        />
      )}
    </>
  );
}

export default App;