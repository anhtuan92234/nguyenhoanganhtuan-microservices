import { useState } from "react";
import { NavLink, Outlet } from "react-router-dom";
import { getCurrentUser, switchMockRole } from "../services/authService";

export default function AdminLayout() {
  const [currentUser, setCurrentUser] = useState(() => getCurrentUser());

  const handleToggleRole = () => {
    const nextRole = currentUser.role === "Admin" ? "Tenant" : "Admin";
    setCurrentUser(switchMockRole(nextRole));
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <header className="navbar" style={{
          backgroundColor: "#1e293b",
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "12px",
        }}
      >
        <NavLink to="/admin" className="navbar-brand">
          ⚙️ Quản Trị Phòng Trọ
        </NavLink>

        <nav className="navbar-links" style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
          <NavLink to="/admin" end>
            Dashboard
          </NavLink>
          <NavLink to="/admin/rooms">Phòng</NavLink>
          <NavLink to="/admin/buildings">Khu trọ & Loại phòng</NavLink>
          <NavLink to="/admin/tenants">Khách thuê</NavLink>
          <NavLink to="/admin/contracts">Hợp đồng</NavLink>
          <NavLink to="/admin/invoices">Hóa đơn</NavLink>
          <NavLink to="/">← Về Client</NavLink>
        </nav>

        <div style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            color: "#f8fafc",
            fontSize: "13px",
          }}
        >
          <span>
            👤 <strong>{currentUser.fullName}</strong> ({currentUser.role})
          </span>
          <button type="button" onClick={handleToggleRole} style={{
            padding: "4px 8px",
            borderRadius: "6px",
            border: "1px solid #64748b",
            background: "#334155",
            color: "#fff",
            cursor: "pointer",
            fontSize: "12px",
          }}
          >
            Đổi Role
          </button>
        </div>
      </header>

      <main className="container" style={{ flex: 1 }}>
        <Outlet />
      </main>
    </div>
  );
}