import { useEffect, useState } from "react";
import { roomService } from "../../services/roomService";
import { buildingService } from "../../services/buildingService";
import { roomTypeService } from "../../services/roomTypeService";
import { formatApiError } from "../../utils/errorMessage";
import { ASSET_ROOM_IMAGES } from "../../assets/roomAssets";

const emptyForm = {
  roomNumber: "",
  monthlyPrice: "",
  depositAmount: "",
  area: "",
  floorNumber: 1,
  maxOccupants: 2,
  status: "AVAILABLE",
  description: "",
  buildingId: "",
  roomTypeId: "",
  images: [],
};

export default function RoomManagePage() {
  const [rooms, setRooms] = useState([]);
  const [buildings, setBuildings] = useState([]);
  const [roomTypes, setRoomTypes] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);

  async function loadAll() {
    try {
      const [roomList, buildingList, typeList] = await Promise.all([
        roomService.getAll(),
        buildingService.getAll(),
        roomTypeService.getAll(),
      ]);
      setRooms(roomList);
      setBuildings(buildingList);
      setRoomTypes(typeList);
      setForm((prev) => ({
        ...prev,
        buildingId: prev.buildingId || buildingList[0]?.id || "",
        roomTypeId: prev.roomTypeId || typeList[0]?.id || "",
      }));
    } catch (err) {
      alert(formatApiError(err, "Không thể tải dữ liệu quản lý phòng!"));
    }
  }

  useEffect(() => {
    loadAll();
  }, []);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleToggleAssetImage(url) {
    setForm((prev) => {
      const current = Array.isArray(prev.images) ? prev.images : [];
      if (current.includes(url)) {
        return { ...prev, images: current.filter((item) => item !== url) };
      }
      if (current.length >= 3) {
        alert("Chỉ được chọn tối đa 3 ảnh cho mỗi phòng!");
        return prev;
      }
      return { ...prev, images: [...current, url] };
    });
  }

  function handleEdit(room) {
    const roomImages = Array.isArray(room.images)
      ? room.images.filter(Boolean).slice(0, 3)
      : [];
    setEditingId(room.id);
    setForm({
      roomNumber: room.roomNumber || room.code || "",
      monthlyPrice: room.monthlyPrice ?? room.price ?? "",
      depositAmount: room.depositAmount ?? room.deposit ?? "",
      area: room.area ?? "",
      floorNumber: room.floorNumber ?? 1,
      maxOccupants: room.maxOccupants ?? 2,
      status: room.status || "AVAILABLE",
      description: room.description || "",
      buildingId: room.buildingId || buildings[0]?.id || "",
      roomTypeId: room.roomTypeId || roomTypes[0]?.id || "",
      images: roomImages,
    });
  }

  function handleReset() {
    setEditingId(null);
    setForm({
      ...emptyForm,
      buildingId: buildings[0]?.id || "",
      roomTypeId: roomTypes[0]?.id || "",
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const payload = {
      roomNumber: form.roomNumber,
      monthlyPrice: Number(form.monthlyPrice),
      depositAmount: Number(form.depositAmount),
      area: Number(form.area),
      floorNumber: Number(form.floorNumber),
      maxOccupants: Number(form.maxOccupants),
      status: form.status,
      description: form.description,
      buildingId: Number(form.buildingId),
      roomTypeId: Number(form.roomTypeId),
      images: (form.images || []).slice(0, 3),
    };

    try {
      if (editingId) {
        await roomService.update(editingId, payload);
        alert("Cập nhật phòng thành công!");
      } else {
        await roomService.create(payload);
        alert("Thêm phòng mới thành công!");
      }
      handleReset();
      loadAll();
    } catch (err) {
      alert(formatApiError(err, "Lưu thông tin phòng thất bại!"));
    }
  }

  async function handleDelete(id) {
    if (!window.confirm("Bạn có chắc muốn xóa phòng này?")) return;
    try {
      await roomService.delete(id);
      alert("Đã xóa phòng!");
      loadAll();
    } catch (err) {
      alert(formatApiError(err, "Không thể xóa phòng!"));
    }
  }

  const selectedImages = Array.isArray(form.images) ? form.images : [];

  return (
    <div className="booking-layout">
      <div className="card">
        <h2 style={{ marginBottom: "14px" }}>Danh sách phòng</h2>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "14px" }}>
            <thead>
              <tr style={{ borderBottom: "2px solid #e5e7eb", textAlign: "left" }}>
                <th style={{ padding: "8px" }}>Mã phòng</th>
                <th style={{ padding: "8px" }}>Khu trọ</th>
                <th style={{ padding: "8px" }}>Giá thuê</th>
                <th style={{ padding: "8px" }}>Ảnh</th>
                <th style={{ padding: "8px" }}>Trạng thái</th>
                <th style={{ padding: "8px" }}>Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {rooms.map((r) => (
                <tr key={r.id} style={{ borderBottom: "1px solid #f3f4f6" }}>
                  <td style={{ padding: "8px", fontWeight: 600 }}>
                    {r.roomNumber || r.code || `#${r.id}`}
                  </td>
                  <td style={{ padding: "8px" }}>{r.buildingName}</td>
                  <td style={{ padding: "8px" }}>
                    {Number(r.monthlyPrice ?? r.price ?? 0).toLocaleString("vi-VN")} đ
                  </td>
                  <td style={{ padding: "8px" }}>
                    {Array.isArray(r.images) ? `${r.images.length}/3 ảnh` : "0/3 ảnh"}
                  </td>
                  <td style={{ padding: "8px" }}>{r.status}</td>
                  <td style={{ padding: "8px", display: "flex", gap: "6px" }}>
                    <button type="button" onClick={() => handleEdit(r)} style={{ padding: "4px 8px", cursor: "pointer" }}>
                      Sửa
                    </button>
                    <button type="button" onClick={() => handleDelete(r.id)} style={{ padding: "4px 8px", color: "#dc2626", cursor: "pointer" }}>
                      Xóa
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="card">
        <h2 style={{ marginBottom: "14px" }}>
          {editingId ? `Sửa phòng #${editingId}` : "Thêm phòng mới"}
        </h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Mã / Số phòng *</label>
            <input name="roomNumber" value={form.roomNumber} onChange={handleChange} required />
          </div>

          <div className="form-group">
            <label>Khu trọ / Tòa nhà *</label>
            <select name="buildingId" value={form.buildingId} onChange={handleChange}
              style={{ width: "100%", padding: "8px 10px", borderRadius: "6px", border: "1px solid #d1d5db" }} required
            >
              {buildings.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.name}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Loại phòng *</label>
            <select name="roomTypeId" value={form.roomTypeId} onChange={handleChange}
            style={{ width: "100%", padding: "8px 10px", borderRadius: "6px", border: "1px solid #d1d5db" }} required
            >
              {roomTypes.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Giá thuê / tháng (VNĐ) *</label>
            <input type="number" name="monthlyPrice" value={form.monthlyPrice} onChange={handleChange} required />
          </div>

          <div className="form-group">
            <label>Tiền đặt cọc (VNĐ) *</label>
            <input type="number" name="depositAmount" value={form.depositAmount} onChange={handleChange} required />
          </div>

          <div className="form-group">
            <label>Diện tích (m²) *</label>
            <input type="number" step="0.1" name="area" value={form.area} onChange={handleChange} required />
          </div>

          <div className="form-group">
            <label>Trạng thái</label>
            <select name="status" value={form.status} onChange={handleChange}
              style={{ width: "100%", padding: "8px 10px", borderRadius: "6px", border: "1px solid #d1d5db" }}
            >
              <option value="AVAILABLE">AVAILABLE</option>
              <option value="RENTED">RENTED</option>
              <option value="MAINTENANCE">MAINTENANCE</option>
            </select>
          </div>

          <div className="form-group">
            <label>Mô tả</label>
            <textarea name="description" rows="2" value={form.description} onChange={handleChange} />
          </div>

          <div className="form-group">
            <label>
              Chọn ảnh từ Assets (tối đa 3 ảnh — đã chọn {selectedImages.length}/3)
            </label>
            <div style={{
                display: "grid",
                gridTemplateColumns: "repeat(2, 1fr)",
                gap: "8px",
                marginTop: "6px",
              }}
            >
              {ASSET_ROOM_IMAGES.map((asset) => {
                const isChecked = selectedImages.includes(asset.url);
                return (
                  <div key={asset.id} onClick={() => handleToggleAssetImage(asset.url)}
                    style={{
                      border: isChecked ? "2px solid #1d4ed8" : "1px solid #d1d5db",
                      backgroundColor: isChecked ? "#eff6ff" : "#fff",
                      borderRadius: "8px",
                      padding: "6px",
                      cursor: "pointer",
                    }}
                  >
                    <img src={asset.url} alt={asset.label} 
                    style={{ width: "100%", height: "64px", objectFit: "cover", borderRadius: "6px", display: "block",}}/>
                    <div style={{ fontSize: "11px", marginTop: "4px", fontWeight: isChecked ? 700 : 500, color: isChecked ? "#1d4ed8" : "#374151",}}>
                      {isChecked ? "✓ " : ""}
                      {asset.label}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <button type="submit" className="btn btn-primary">
            {editingId ? "Cập nhật phòng" : "Lưu phòng mới"}
          </button>
          {editingId && (
            <button type="button" className="btn" style={{ backgroundColor: "#e5e7eb" }} onClick={handleReset}>
              Hủy sửa
            </button>
          )}
        </form>
      </div>
    </div>
  );
}