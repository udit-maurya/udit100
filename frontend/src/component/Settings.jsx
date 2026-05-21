function Settings({ darkMode = false, setDarkMode, onLogout }) {

  const handleToggle = () => {
    setDarkMode(prev => !prev);
  };

  return (
    <div className="card">
      <h2>Settings ⚙️</h2>

      <div className="setting-item">
        <span>Dark Mode</span>

        <label className="switch">
          <input
            type="checkbox"
            checked={darkMode}
            onChange={handleToggle}
          />
          <span className="slider"></span>
        </label>
      </div>

      {/* ✅ LOGOUT BUTTON 🔥 */}
      <button className="logout-btn" onClick={onLogout}>
        Logout 🚪
      </button>
    </div>
  );
}

export default Settings;