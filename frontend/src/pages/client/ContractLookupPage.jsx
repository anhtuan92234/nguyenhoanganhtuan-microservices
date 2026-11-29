import { useEffect, useState } from "react";
import { contractService } from "../../services/contractService";
import { formatApiError } from "../../utils/errorMessage";

export default function ContractLookupPage() {
  const [contracts, setContracts] = useState([]);
  const [keyword, setKeyword] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [loading, setLoading] = useState(false);

  async function loadContracts(status = statusFilter) {
    try {
      setLoading(true);
      const data = await contractService.getAll(status || undefined);
      setContracts(data);
    } catch (err) {
      alert(formatApiError(err, "Không thể tải danh sách hợp đồng!"));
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

      <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", marginBottom: "16px" }}>
        <input
          type="text"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          placeholder="Tìm theo mã hợp đồng (VD: HD-2026-101) hoặc Room ID..."
          style={{
            flex: 1,
            minWidth: "240px",
            padding: "8px 12px",
            borderRadius: "6px",
            border: "1px solid #d1d5db",
          }}
        />

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          style={{
            padding: "8px 12px",
            borderRadius: "6px",
            border: "1px solid #d1d5db",
          }}
        >
          <option value="">Tất cả trạng thái</option>
          <option value="ACTIVE">Đang hiệu lực (ACTIVE)</option>
          <option value="EXPIRED">Đã hết hạn (EXPIRED)</option>
          <option value="TERMINATED">Đã thanh lý (TERMINATED)</option>
        </select>
      </div>

      {loading ? (
        <p>Đang tải dữ liệu hợp đồng...</p>
      ) : filteredContracts.length === 0 ? (
        <p style={{ color: "#6b7280" }}>Không tìm thấy hợp đồng phù hợp.</p>
      ) : (
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "14px" }}>
            <thead>
              <tr style={{ borderBottom: "2px solid #e5e7eb", textAlign: "left" }}>
                <th style={{ padding: "10px 8px" }}>Mã hợp đồng</th>
                <th style={{ padding: "10px 8px" }}>Phòng (ID)</th>
                <th style={{ padding: "10px 8px" }}>Thời hạn thuê</th>
                <th style={{ padding: "10px 8px" }}>Giá thuê/tháng</th>
                <th style={{ padding: "10px 8px" }}>Tiền cọc</th>
                <th style={{ padding: "10px 8px" }}>Trạng thái</th>
              </tr>
            </thead>
            <tbody>
              {filteredContracts.map((c) => (
                <tr key={c.id} style={{ borderBottom: "1px solid #f3f4f6" }}>
                  <td style={{ padding: "10px 8px", fontWeight: 600 }}>{c.contractCode}</td>
                  <td style={{ padding: "10px 8px" }}>Phòng #{c.roomId}</td>
                  <td style={{ padding: "10px 8px" }}>
                    {c.startDate} → {c.endDate}
                  </td>
                  <td style={{ padding: "10px 8px" }}>
                    {Number(c.monthlyRent).toLocaleString("vi-VN")} đ
                  </td>
                  <td style={{ padding: "10px 8px" }}>
                    {Number(c.depositAmount).toLocaleString("vi-VN")} đ
                  </td>
                  <td style={{ padding: "10px 8px" }}>
                    <span className="badge badge-available">{c.status}</span>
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