import { useState } from "react";
import { NavLink } from "react-router-dom";
import { getCurrentUser, switchMockRole } from "../services/authService";

export default function Header() {
  const [currentUser, setCurrentUser] = useState(() => getCurrentUser());

  const handleSwitchRole = () => {
    const nextRole = currentUser.role === "Admin" ? "Tenant" : "Admin";
    setCurrentUser(switchMockRole(nextRole));
  };

  return (
    <header className="navbar">
      <NavLink to="/" className="navbar-brand">
        🏠 Hệ Thống Phòng Trọ
      </NavLink>

      <nav className="navbar-links">
        <NavLink to="/" end>
          Trang chủ
        </NavLink>
        <NavLink to="/rooms">
          Danh sách phòng
        </NavLink>
        <NavLink to="/contracts">
          Tra cứu hợp đồng
        </NavLink>
        <NavLink to="/admin">
          Quản trị (Admin)
        </NavLink>
      </nav>

      <div className="user-pill">
        <span>👤 {currentUser.fullName} ({currentUser.role})</span>
        <button type="button" className="btn-role-switch" onClick={handleSwitchRole}>
          Đổi Role
        </button>
      </div>
    </header>
  );
}