import { useEffect, useState } from "react";
import { contractService } from "../../services/contractService";
import { formatApiError } from "../../utils/errorMessage";
import LoadingSpinner from "../../components/common/LoadingSpinner";
import AlertMessage from "../../components/common/AlertMessage";
import StatusBadge from "../../components/common/StatusBadge";

export default function ContractLookupPage() {
  const [contracts, setContracts] = useState([]);
  const [keyword, setKeyword] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  async function loadContracts(status = statusFilter) {
    try {
      setLoading(true);
      setErrorMsg("");
      const data = await contractService.getAll(status || undefined);
      setContracts(Array.isArray(data) ? data : []);
    } catch (err) {
      setErrorMsg(formatApiError(err, "Không thể tải danh sách hợp đồng!"));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadContracts(statusFilter);
  }, [statusFilter]);

  const filteredContracts = contracts.filter((c) => {
    if (!keyword.trim()) return true;
    const q = keyword.trim().toLowerCase();
    return (
      String(c.contractCode || "").toLowerCase().includes(q) ||
      String(c.roomId || "").toLowerCase().includes(q) ||
      String(c.primaryTenantId || "").toLowerCase().includes(q)
    );
  });

  return (
    <div className="card">
      <h2 style={{ fontSize: "22px", color: "#0f3a6d", marginBottom: "14px" }}>
        📄 Tra Cứu Hợp Đồng Thuê Phòng
      </h2>

      <AlertMessage type="error" message={errorMsg} onClose={() => setErrorMsg("")} />

      <div className="filter-bar">
        <input type="text" value={keyword} onChange={(e) => setKeyword(e.target.value)}
          placeholder="Tìm theo mã hợp đồng (VD: HD-2026-101) hoặc Room ID..."
          style={{ flex: 1, minWidth: "240px" }}
        />

        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          <option value="">Tất cả trạng thái</option>
          <option value="ACTIVE">Đang hiệu lực (ACTIVE)</option>
          <option value="EXPIRED">Đã hết hạn (EXPIRED)</option>
          <option value="TERMINATED">Đã thanh lý (TERMINATED)</option>
        </select>
      </div>

      {loading ? (
        <LoadingSpinner text="Đang tải dữ liệu hợp đồng..." />
      ) : filteredContracts.length === 0 ? (
        <p style={{ color: "#6b7280" }}>Không tìm thấy hợp đồng phù hợp.</p>
      ) : (
        <div className="table-responsive">
          <table className="data-table">
            <thead>
              <tr>
                <th>Mã hợp đồng</th>
                <th>Phòng (ID)</th>
                <th>Thời hạn thuê</th>
                <th>Giá thuê/tháng</th>
                <th>Tiền cọc</th>
                <th>Trạng thái</th>
              </tr>
            </thead>
            <tbody>
              {filteredContracts.map((c) => (
                <tr key={c.id}>
                  <td>
                    <strong>{c.contractCode}</strong>
                  </td>
                  <td>Phòng #{c.roomId}</td>
                  <td>
                    {c.startDate} → {c.endDate}
                  </td>
                  <td>{Number(c.monthlyRent || 0).toLocaleString("vi-VN")} đ</td>
                  <td>{Number(c.depositAmount || 0).toLocaleString("vi-VN")} đ</td>
                  <td>
                    <StatusBadge status={c.status} />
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