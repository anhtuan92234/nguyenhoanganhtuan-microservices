import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { roomService } from "../../services/roomService";
import { buildingService } from "../../services/buildingService";
import { contractService } from "../../services/contractService";
import { tenantService } from "../../services/tenantService";
import { billingService } from "../../services/billingService";
import LoadingSpinner from "../../components/common/LoadingSpinner";
import AlertMessage from "../../components/common/AlertMessage";
import { formatApiError } from "../../utils/errorMessage";

export default function DashboardPage() {
  const [stats, setStats] = useState({
    totalRooms: 0,
    availableRooms: 0,
    totalBuildings: 0,
    totalContracts: 0,
    totalTenants: 0,
    unpaidInvoices: 0,
  });
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    async function loadStats() {
      setLoading(true);
      try {
        const [roomsRes, buildingsRes, contractsRes, tenantsRes, invoicesRes] =
          await Promise.allSettled([
            roomService.getAll(),
            buildingService.getAll(),
            contractService.getAll(),
            tenantService.getAll(),
            billingService.getAll(),
          ]);

        const rooms = roomsRes.status === "fulfilled" && Array.isArray(roomsRes.value) ? roomsRes.value : [];
        const buildings = buildingsRes.status === "fulfilled" && Array.isArray(buildingsRes.value) ? buildingsRes.value : [];
        const contracts = contractsRes.status === "fulfilled" && Array.isArray(contractsRes.value) ? contractsRes.value : [];
        const tenants = tenantsRes.status === "fulfilled" && Array.isArray(tenantsRes.value) ? tenantsRes.value : [];
        const invoices = invoicesRes.status === "fulfilled" && Array.isArray(invoicesRes.value) ? invoicesRes.value : [];

        setStats({
          totalRooms: rooms.length,
          availableRooms: rooms.filter((r) => r.status === "AVAILABLE").length,
          totalBuildings: buildings.length,
          totalContracts: contracts.length,
          totalTenants: tenants.length,
          unpaidInvoices: invoices.filter((i) => i.status !== "PAID").length,
        });

        const failed = [roomsRes, buildingsRes, contractsRes, tenantsRes, invoicesRes].find(
          (r) => r.status === "rejected"
        );
        if (failed) {
          setErrorMsg(formatApiError(failed.reason, "Một số service chưa phản hồi đủ dữ liệu."));
        }
      } finally {
        setLoading(false);
      }
    }
    loadStats();
  }, []);

  if (loading) return <LoadingSpinner text="Đang tải thống kê tổng quan..." />;

  return (
    <div>
      <h2 style={{ marginBottom: "16px" }}>Tổng quan hệ thống</h2>
      <AlertMessage type="error" message={errorMsg} onClose={() => setErrorMsg("")} />

      <div className="room-grid">
        <div className="card">
          <p style={{ color: "#6b7280", fontSize: "14px" }}>Tổng số phòng</p>
          <div className="price-text">{stats.totalRooms}</div>
          <Link to="/admin/rooms" className="card-link">Quản lý phòng →</Link>
        </div>

        <div className="card">
          <p style={{ color: "#6b7280", fontSize: "14px" }}>Phòng còn trống</p>
          <div className="price-text" style={{ color: "#15803d" }}>{stats.availableRooms}</div>
          <Link to="/rooms" className="card-link">Xem trang thuê phòng →</Link>
        </div>

        <div className="card">
          <p style={{ color: "#6b7280", fontSize: "14px" }}>Số khu trọ / tòa nhà</p>
          <div className="price-text">{stats.totalBuildings}</div>
          <Link to="/admin/buildings" className="card-link">Quản lý khu trọ →</Link>
        </div>

        <div className="card">
          <p style={{ color: "#6b7280", fontSize: "14px" }}>Khách thuê</p>
          <div className="price-text">{stats.totalTenants}</div>
          <Link to="/admin/tenants" className="card-link">Quản lý khách thuê →</Link>
        </div>

        <div className="card">
          <p style={{ color: "#6b7280", fontSize: "14px" }}>Hợp đồng đã lập</p>
          <div className="price-text">{stats.totalContracts}</div>
          <Link to="/admin/contracts" className="card-link">Xem danh sách hợp đồng →</Link>
        </div>

        <div className="card">
          <p style={{ color: "#6b7280", fontSize: "14px" }}>Hóa đơn chờ thanh toán</p>
          <div className="price-text" style={{ color: "#b45309" }}>{stats.unpaidInvoices}</div>
          <Link to="/admin/invoices" className="card-link">Quản lý hóa đơn →</Link>
        </div>
      </div>
    </div>
  );
}