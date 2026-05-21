import { useState } from "react";

function ProjectBoard({ 
  projects = [], 
  team = [],                
  addProject, 
  removeProject,
  addTask, 
  removeTask,          // ✅ NEW
  updateTaskStatus,
  assignTask                
}) {
  const [projectName, setProjectName] = useState("");

  return (
    <div className="content">

      {/* ADD PROJECT */}
      <div className="card">
        <h3>Add Project</h3>

        <input
          type="text"
          placeholder="Project Name"
          value={projectName}
          onChange={(e) => setProjectName(e.target.value)}
        />

        <button onClick={() => {
          if (!projectName.trim()) return;
          addProject(projectName);
          setProjectName("");
        }}>
          Add Project
        </button>
      </div>

      {/* PROJECT LIST */}
      {projects.map(project => (
        <ProjectCard
          key={project.id}
          project={project}
          team={team}
          removeProject={removeProject}
          addTask={addTask}
          removeTask={removeTask}     // ✅ PASS
          updateTaskStatus={updateTaskStatus}
          assignTask={assignTask}
        />
      ))}
    </div>
  );
}

function ProjectCard({ 
  project, 
  team,
  removeProject,
  addTask,
  removeTask,      // ✅ RECEIVE
  updateTaskStatus,
  assignTask
}) {
  const [taskName, setTaskName] = useState("");

  return (
    <div className="card">
      
      {/* PROJECT HEADER */}
      <div className="project-header">
        <h2>{project.name}</h2>

        <button 
          className="remove-btn"
          onClick={() => removeProject(project.id)}
        >
          Remove Project
        </button>
      </div>

      {/* ADD TASK */}
      <div className="task-input">
        <input
          type="text"
          placeholder="New Task"
          value={taskName}
          onChange={(e) => setTaskName(e.target.value)}
        />

        <button onClick={() => {
          if (!taskName.trim()) return;
          addTask(project.id, taskName);
          setTaskName("");
        }}>
          Add Task
        </button>
      </div>

      {/* TASK LIST */}
      {(project.tasks || []).map(task => (
        <div key={task.id} className="task">

          <span>{task.name}</span>

          <select
            value={task.status}
            onChange={(e) =>
              updateTaskStatus(project.id, task.id, e.target.value)
            }
          >
            <option>Todo</option>
            <option>In Progress</option>
            <option>Done</option>
          </select>

          <select
            value={task.assignedTo || ""}
            onChange={(e) =>
              assignTask(project.id, task.id, e.target.value)
            }
          >
            <option value="">Assign Member</option>

            {(team || []).map(member => (
              <option key={member.id} value={member.name}>
                {member.name}
              </option>
            ))}
          </select>

          {/* ✅ REMOVE TASK BUTTON 🔥 */}
          <button
            className="task-remove-btn"
            onClick={() => removeTask(project.id, task.id)}
          >
            ✕
          </button>

        </div>
      ))}
    </div>
  );
}

export default ProjectBoard;