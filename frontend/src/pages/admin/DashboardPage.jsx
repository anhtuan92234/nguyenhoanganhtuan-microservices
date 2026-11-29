import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { roomService } from "../../services/roomService";
import { buildingService } from "../../services/buildingService";
import { contractService } from "../../services/contractService";

export default function DashboardPage() {
  const [stats, setStats] = useState({
    totalRooms: 0,
    availableRooms: 0,
    totalBuildings: 0,
    totalContracts: 0,
  });

  useEffect(() => {
    async function loadStats() {
      try {
        const [rooms, buildings, contracts] = await Promise.all([
          roomService.getAll(),
          buildingService.getAll(),
          contractService.getAll(),
        ]);
        setStats({
          totalRooms: rooms.length,
          availableRooms: rooms.filter((r) => r.status === "AVAILABLE").length,
          totalBuildings: buildings.length,
          totalContracts: contracts.length,
        });
      } catch (err) {
        console.error(err);
      }
    }
    loadStats();
  }, []);

  return (
    <div>
      <h2 style={{ marginBottom: "16px" }}>Tổng quan hệ thống</h2>
      <div className="room-grid">
        <div className="card">
          <p style={{ color: "#6b7280", fontSize: "14px" }}>Tổng số phòng</p>
          <div className="price-text">{stats.totalRooms}</div>
          <Link to="/admin/rooms" style={{ color: "#1d4ed8", fontSize: "14px" }}>
            Quản lý phòng →
          </Link>
        </div>

        <div className="card">
          <p style={{ color: "#6b7280", fontSize: "14px" }}>Phòng còn trống</p>
          <div className="price-text" style={{ color: "#15803d" }}>
            {stats.availableRooms}
          </div>
          <Link to="/rooms" style={{ color: "#1d4ed8", fontSize: "14px" }}>
            Xem trang thuê phòng →
          </Link>
        </div>

        <div className="card">
          <p style={{ color: "#6b7280", fontSize: "14px" }}>Số khu trọ / tòa nhà</p>
          <div className="price-text">{stats.totalBuildings}</div>
          <Link to="/admin/buildings" style={{ color: "#1d4ed8", fontSize: "14px" }}>
            Quản lý khu trọ →
          </Link>
        </div>

        <div className="card">
          <p style={{ color: "#6b7280", fontSize: "14px" }}>Hợp đồng đã lập</p>
          <div className="price-text">{stats.totalContracts}</div>
          <Link to="/admin/contracts" style={{ color: "#1d4ed8", fontSize: "14px" }}>
            Xem danh sách hợp đồng →
          </Link>
        </div>
      </div>
    </div>
  );
}