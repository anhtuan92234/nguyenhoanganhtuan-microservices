import { Link } from "react-router-dom";

export default function HomePage() {
  return (
    <div className="card" style={{ textAlign: "center", padding: "48px 24px" }}>
      <h1 style={{ fontSize: "28px", color: "#0f3a6d", marginBottom: "12px" }}>
        Hệ Thống Quản Lý & Cho Thuê Phòng Trọ / Chung Cư
      </h1>
      <p style={{ color: "#4b5563", maxWidth: "640px", margin: "0 auto 24px" }}>
        Xem danh sách phòng trọ trực tuyến từ Room Service và thực hiện lập hợp đồng thuê
        phòng đồng bộ qua Contract Service.
      </p>
      <Link to="/rooms" className="btn btn-primary" style={{ display: "inline-block", width: "auto", padding: "12px 28px" }}>
        Xem danh sách phòng & Thuê phòng ngay
      </Link>
    </div>
  );
}