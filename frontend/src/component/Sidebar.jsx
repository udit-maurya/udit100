function Sidebar({ activePage = "Dashboard", setActivePage }) {

  const menuItems = ["Dashboard", "Projects", "Tasks", "Team", "Settings"];

  return (
    <div className="sidebar">
      <h2>PM Tool</h2>

      <nav>
        {menuItems.map(item => (
          <div
            key={item}
            className={`menu-item ${activePage === item ? "active" : ""}`}
            onClick={() => setActivePage(item)}
          >
            {item}
          </div>
        ))}
      </nav>
    </div>
  );
}

export default Sidebar;
