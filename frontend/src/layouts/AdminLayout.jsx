import { NavLink, Outlet } from "react-router-dom";

export default function AdminLayout() {
  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <header className="navbar" style={{ backgroundColor: "#1e293b" }}>
        <span className="navbar-brand">⚙️ Trang Quản Trị Hệ Thống</span>
        <nav className="navbar-links">
          <NavLink to="/admin" end>
            Dashboard
          </NavLink>
          <NavLink to="/">Về trang Client</NavLink>
        </nav>
      </header>
      <main className="container" style={{ flex: 1 }}>
        <Outlet />
      </main>
    </div>
  );
}