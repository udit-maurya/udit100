import { useState } from "react";

function Team({ team = [], addMember, removeMember }) {

  const [name, setName] = useState("");
  const [role, setRole] = useState("");

  const handleAdd = () => {
    if (!name.trim() || !role.trim()) {
      alert("Please fill all fields");
      return;
    }

    addMember(name, role);

    setName("");
    setRole("");
  };

  return (
    <div className="card">
      <h2>Team Members 👥</h2>

      {/* INPUT SECTION */}
      <div className="team-input">

        <input
          type="text"
          placeholder="Member Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="text"
          placeholder="Role / Position"
          value={role}
          onChange={(e) => setRole(e.target.value)}
        />

        <button onClick={handleAdd}>
          Add Member
        </button>

      </div>

      {/* MEMBER LIST */}
      <div className="team-list">

        {team.length === 0 ? (
          <p className="empty-text">No team members added</p>
        ) : (
          team.map(member => (
            <div key={member.id} className="member">

              <div className="avatar">
                {member.name.charAt(0).toUpperCase()}
              </div>

              <div className="member-info">
                <h4>{member.name}</h4>
                <p>{member.role}</p>
              </div>

              <button
                className="delete-btn"
                onClick={() => removeMember(member.id)}
              >
                ✕
              </button>

            </div>
          ))
        )}

      </div>
    </div>
  );
}

export default Team;
