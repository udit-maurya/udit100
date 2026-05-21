function Header({ title = "Dashboard" }) {
  return (
    <div className="header">
      <h1>{title}</h1>
      <div className="user">Welcome 👋</div>
    </div>
  );
}

export default Header;
