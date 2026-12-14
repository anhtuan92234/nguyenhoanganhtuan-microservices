export default function ContractDraftPanel({
  selectedRoom,
  formData,
  tenants = [],
  onSelectTenant,
  onChange,
  onSubmit,
  loading,
  onClearRoom,
}) {
  return (
    <div className="card">
      <h2 style={{ fontSize: "18px", marginBottom: "12px", color: "#0f3a6d" }}>
        📋 Phiếu Lập Hợp Đồng Thuê Phòng
      </h2>

      {!selectedRoom ? (
        <p style={{ color: "#6b7280", fontSize: "14px" }}>
          Vui lòng chọn một phòng còn trống ở danh sách bên trái để lập hợp đồng.
        </p>
      ) : (
        <form onSubmit={onSubmit}>
          <div
            style={{
              backgroundColor: "#eff6ff",
              padding: "10px 12px",
              borderRadius: "6px",
              marginBottom: "14px",
              fontSize: "14px",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <strong>
                Phòng {selectedRoom.roomNumber} ({selectedRoom.buildingName})
              </strong>
              <button type="button" onClick={onClearRoom}
                style={{
                  background: "none",
                  border: "none",
                  color: "#dc2626",
                  cursor: "pointer",
                  fontWeight: 600,
                }}
              >
                Bỏ chọn
              </button>
            </div>
            <div style={{ marginTop: "4px", color: "#1e40af" }}>
              Giá thuê: {Number(selectedRoom.monthlyPrice).toLocaleString("vi-VN")} đ/tháng
            </div>
          </div>

          <div className="form-group">
            <label>Mã hợp đồng *</label>
            <input type="text" name="contractCode" value={formData.contractCode} onChange={onChange}
            placeholder="VD: HD-2026-105" required
            />
          </div>

          {Array.isArray(tenants) && tenants.length > 0 && onSelectTenant && (
            <div className="form-group">
              <label>Chọn nhanh khách thuê có sẵn</label>
              <select value={formData.primaryTenantId || ""} onChange={(e) => onSelectTenant(e.target.value)}>
                <option value="">-- Nhập thủ công / Chọn khách thuê --</option>
                {tenants.map((t) => (
                  <option key={t.id} value={t.id}>
                    #{t.id} - {t.fullName} ({t.phone || t.idCardNumber})
                  </option>
                ))}
              </select>
            </div>
          )}

          <div className="form-group">
            <label>ID Khách thuê chính *</label>
            <input type="number" name="primaryTenantId" value={formData.primaryTenantId} onChange={onChange}
              min="1" required
            />
          </div>

          <div className="form-group">
            <label>Họ tên khách thuê chính *</label>
            <input type="text" name="tenantFullName" value={formData.tenantFullName} onChange={onChange}
              placeholder="Nguyễn Văn A" required
            />
          </div>

          <div className="form-group">
            <label>Số CCCD *</label>
            <input type="text" name="idCardNumber" value={formData.idCardNumber} onChange={onChange}
              placeholder="079204001234" required
            />
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
            <div className="form-group">
              <label>Ngày bắt đầu *</label>
              <input type="date" name="startDate" value={formData.startDate} onChange={onChange} required/>
            </div>

            <div className="form-group">
              <label>Ngày kết thúc *</label>
              <input type="date" name="endDate" value={formData.endDate} onChange={onChange} required/>
            </div>
          </div>

          <div className="form-group">
            <label>Tiền đặt cọc (VNĐ) *</label>
            <input type="number" name="depositAmount" value={formData.depositAmount} onChange={onChange} min="0" required/>
          </div>

          <div className="form-group">
            <label>Ghi chú</label>
            <textarea name="notes" rows="2" value={formData.notes} onChange={onChange} placeholder="Ghi chú thêm về hợp đồng..."/>
          </div>

          <button type="submit" className="btn btn-success" disabled={loading}>
            {loading ? "Đang xử lý hợp đồng..." : "✅ Xác nhận lập hợp đồng"}
          </button>
        </form>
      )}
    </div>
  );
}