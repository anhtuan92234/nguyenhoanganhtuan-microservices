import { NavLink } from "react-router-dom";

export default function Header() {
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
    </header>
  );
}