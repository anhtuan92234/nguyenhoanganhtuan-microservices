import { useEffect, useState } from "react";
import { contractService } from "../../services/contractService";
import { formatApiError } from "../../utils/errorMessage";

export default function ContractManagePage() {
  const [contracts, setContracts] = useState([]);

  async function loadContracts() {
    try {
      const data = await contractService.getAll();
      setContracts(data);
    } catch (err) {
      alert(formatApiError(err, "Không thể tải danh sách hợp đồng!"));
    }
  }

  useEffect(() => {
    loadContracts();
  }, []);

  async function handleDelete(id) {
    if (!window.confirm("Xóa hợp đồng này?")) return;
    try {
      await contractService.delete(id);
      loadContracts();
    } catch (err) {
      alert(formatApiError(err));
    }
  }

  return (
    <div className="card">
      <h2 style={{ marginBottom: "14px" }}>Danh sách hợp đồng thuê phòng</h2>
      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "14px" }}>
          <thead>
            <tr style={{ borderBottom: "2px solid #e5e7eb", textAlign: "left" }}>
              <th style={{ padding: "8px" }}>Mã HĐ</th>
              <th style={{ padding: "8px" }}>Room ID</th>
              <th style={{ padding: "8px" }}>Thời hạn</th>
              <th style={{ padding: "8px" }}>Giá thuê/tháng</th>
              <th style={{ padding: "8px" }}>Tiền cọc</th>
              <th style={{ padding: "8px" }}>Trạng thái</th>
              <th style={{ padding: "8px" }}>Thao tác</th>
            </tr>
          </thead>
          <tbody>
            {contracts.map((c) => (
              <tr key={c.id} style={{ borderBottom: "1px solid #f3f4f6" }}>
                <td style={{ padding: "8px", fontWeight: 600 }}>{c.contractCode}</td>
                <td style={{ padding: "8px" }}>#{c.roomId}</td>
                <td style={{ padding: "8px" }}>
                  {c.startDate} → {c.endDate}
                </td>
                <td style={{ padding: "8px" }}>
                  {Number(c.monthlyRent).toLocaleString("vi-VN")} đ
                </td>
                <td style={{ padding: "8px" }}>
                  {Number(c.depositAmount).toLocaleString("vi-VN")} đ
                </td>
                <td style={{ padding: "8px" }}>{c.status}</td>
                <td style={{ padding: "8px" }}>
                  <button type="button" onClick={() => handleDelete(c.id)} style={{ padding: "4px 8px", color: "#dc2626", cursor: "pointer" }}>
                    Xóa
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}