import { NavLink, Outlet } from "react-router-dom";

export default function AdminLayout() {
  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <header className="navbar" style={{ backgroundColor: "#1e293b" }}>
        <NavLink to="/admin" className="navbar-brand">
          ⚙️ Quản Trị Phòng Trọ
        </NavLink>
        <nav className="navbar-links">
          <NavLink to="/admin" end>
            Dashboard
          </NavLink>
          <NavLink to="/admin/rooms">Quản lý Phòng</NavLink>
          <NavLink to="/admin/buildings">Khu trọ & Loại phòng</NavLink>
          <NavLink to="/admin/contracts">Hợp đồng</NavLink>
          <NavLink to="/">← Về Client</NavLink>
        </nav>
      </header>
      <main className="container" style={{ flex: 1 }}>
        <Outlet />
      </main>
    </div>
  );
}