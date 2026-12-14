import { useEffect, useState } from "react";
import { contractService } from "../../services/contractService";
import { formatApiError } from "../../utils/errorMessage";
import AlertMessage from "../../components/common/AlertMessage";
import LoadingSpinner from "../../components/common/LoadingSpinner";
import StatusBadge from "../../components/common/StatusBadge";

export default function ContractManagePage() {
  const [contracts, setContracts] = useState([]);
  const [statusFilter, setStatusFilter] = useState("");
  const [loading, setLoading] = useState(false);
  const [alert, setAlert] = useState({ type: "info", message: "" });

  async function loadContracts(status = statusFilter) {
    setLoading(true);
    try {
      const data = await contractService.getAll(status);
      setContracts(Array.isArray(data) ? data : []);
    } catch (err) {
      setAlert({ type: "error", message: formatApiError(err, "Không thể tải danh sách hợp đồng!") });
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadContracts();
  }, []);

  async function handleDelete(id) {
    if (!window.confirm("Xóa hợp đồng này?")) return;
    try {
      await contractService.delete(id);
      setAlert({ type: "success", message: "Đã xóa hợp đồng." });
      await loadContracts();
    } catch (err) {
      setAlert({ type: "error", message: formatApiError(err, "Xóa hợp đồng thất bại.") });
    }
  }

  return (
    <div className="card">
      <h2 style={{ marginBottom: "14px" }}>Danh sách hợp đồng thuê phòng</h2>

      <AlertMessage type={alert.type} message={alert.message} onClose={() => setAlert({ type: "info", message: "" })}/>

      <div className="filter-bar">
        <select value={statusFilter} onChange={(e) => {
          const nextStatus = e.target.value;
          setStatusFilter(nextStatus);
          loadContracts(nextStatus);
        }}
        >
          <option value="">Tất cả trạng thái</option>
          <option value="ACTIVE">Đang hiệu lực</option>
          <option value="EXPIRED">Hết hạn</option>
          <option value="TERMINATED">Đã thanh lý</option>
        </select>
      </div>

      {loading ? (
        <LoadingSpinner text="Đang tải danh sách hợp đồng..." />
      ) : contracts.length === 0 ? (
        <p style={{ color: "#6b7280", padding: "12px 0" }}>Không có hợp đồng nào.</p>
      ) : (
        <div className="table-responsive">
          <table className="data-table">
            <thead>
              <tr>
                <th>Mã HĐ</th>
                <th>Room ID</th>
                <th>Thời hạn</th>
                <th>Giá thuê/tháng</th>
                <th>Tiền cọc</th>
                <th>Trạng thái</th>
                <th>Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {contracts.map((c) => (
                <tr key={c.id}>
                  <td><strong>{c.contractCode}</strong></td>
                  <td>#{c.roomId}</td>
                  <td>{c.startDate} → {c.endDate}</td>
                  <td>{Number(c.monthlyRent || 0).toLocaleString("vi-VN")} đ</td>
                  <td>{Number(c.depositAmount || 0).toLocaleString("vi-VN")} đ</td>
                  <td><StatusBadge status={c.status} /></td>
                  <td>
                    <button type="button" className="btn-sm btn-danger" onClick={() => handleDelete(c.id)}>
                      Xóa
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}