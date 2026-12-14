import { useEffect, useState } from "react";
import { roomService } from "../../services/roomService";
import { buildingService } from "../../services/buildingService";
import { roomTypeService } from "../../services/roomTypeService";
import { formatApiError } from "../../utils/errorMessage";
import { ASSET_ROOM_IMAGES } from "../../assets/roomAssets";
import AlertMessage from "../../components/common/AlertMessage";
import LoadingSpinner from "../../components/common/LoadingSpinner";
import StatusBadge from "../../components/common/StatusBadge";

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
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [alert, setAlert] = useState({ type: "info", message: "" });

  async function loadAll() {
    setLoading(true);
    try {
      const [roomList, buildingList, typeList] = await Promise.all([
        roomService.getAll(),
        buildingService.getAll(),
        roomTypeService.getAll(),
      ]);
      const safeRooms = Array.isArray(roomList) ? roomList : [];
      const safeBuildings = Array.isArray(buildingList) ? buildingList : [];
      const safeTypes = Array.isArray(typeList) ? typeList : [];

      setRooms(safeRooms);
      setBuildings(safeBuildings);
      setRoomTypes(safeTypes);
      setForm((prev) => ({
        ...prev,
        buildingId: prev.buildingId || safeBuildings[0]?.id || "",
        roomTypeId: prev.roomTypeId || safeTypes[0]?.id || "",
      }));
    } catch (err) {
      setAlert({
        type: "error",
        message: formatApiError(err, "Không thể tải dữ liệu quản lý phòng!"),
      });
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadAll();
  }, []);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  }

  function handleToggleAssetImage(url) {
    setForm((prev) => {
      const current = Array.isArray(prev.images) ? prev.images : [];
      if (current.includes(url)) {
        return { ...prev, images: current.filter((item) => item !== url) };
      }
      if (current.length >= 3) {
        setAlert({ type: "error", message: "Chỉ được chọn tối đa 3 ảnh cho mỗi phòng!" });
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
    setErrors({});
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
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleReset() {
    setEditingId(null);
    setErrors({});
    setForm({
      ...emptyForm,
      buildingId: buildings[0]?.id || "",
      roomTypeId: roomTypes[0]?.id || "",
    });
  }

  function validateForm() {
    const nextErrors = {};
    if (!form.roomNumber.trim()) nextErrors.roomNumber = "Vui lòng nhập mã / số phòng.";
    if (!form.buildingId) nextErrors.buildingId = "Vui lòng chọn khu trọ / tòa nhà.";
    if (!form.roomTypeId) nextErrors.roomTypeId = "Vui lòng chọn loại phòng.";
    if (Number(form.monthlyPrice) <= 0) nextErrors.monthlyPrice = "Giá thuê phải lớn hơn 0.";
    if (Number(form.depositAmount) < 0 || form.depositAmount === "") {
      nextErrors.depositAmount = "Tiền cọc không được âm.";
    }
    if (Number(form.area) <= 0) nextErrors.area = "Diện tích phải lớn hơn 0.";
    return nextErrors;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setAlert({ type: "error", message: "Vui lòng kiểm tra lại thông tin phòng." });
      return;
    }

    const payload = {
      roomNumber: form.roomNumber.trim(),
      monthlyPrice: Number(form.monthlyPrice),
      depositAmount: Number(form.depositAmount),
      area: Number(form.area),
      floorNumber: Number(form.floorNumber),
      maxOccupants: Number(form.maxOccupants),
      status: form.status,
      description: form.description.trim(),
      buildingId: Number(form.buildingId),
      roomTypeId: Number(form.roomTypeId),
      images: (form.images || []).slice(0, 3),
    };

    setSubmitting(true);
    try {
      if (editingId) {
        await roomService.update(editingId, payload);
        setAlert({ type: "success", message: "Cập nhật phòng thành công!" });
      } else {
        await roomService.create(payload);
        setAlert({ type: "success", message: "Thêm phòng mới thành công!" });
      }
      handleReset();
      await loadAll();
    } catch (err) {
      setAlert({
        type: "error",
        message: formatApiError(err, "Lưu thông tin phòng thất bại!"),
      });
    } finally {
      setSubmitting(false);
    }
  }

  async function handleDelete(id) {
    if (!window.confirm("Bạn có chắc muốn xóa phòng này?")) return;
    try {
      await roomService.delete(id);
      setAlert({ type: "success", message: "Đã xóa phòng!" });
      await loadAll();
    } catch (err) {
      setAlert({
        type: "error",
        message: formatApiError(err, "Không thể xóa phòng!"),
      });
    }
  }

  const selectedImages = Array.isArray(form.images) ? form.images : [];

  return (
    <div>
      <AlertMessage type={alert.type} message={alert.message} onClose={() => setAlert({ type: "info", message: "" })}/>

      <div className="booking-layout">
        <div className="card">
          <h2 style={{ marginBottom: "14px" }}>Danh sách phòng</h2>
          {loading ? (
            <LoadingSpinner text="Đang tải danh sách phòng..." />
          ) : rooms.length === 0 ? (
            <p style={{ color: "#6b7280" }}>Chưa có phòng nào.</p>
          ) : (
            <div className="table-responsive">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Mã phòng</th>
                    <th>Khu trọ</th>
                    <th>Giá thuê</th>
                    <th>Ảnh</th>
                    <th>Trạng thái</th>
                    <th>Thao tác</th>
                  </tr>
                </thead>
                <tbody>
                  {rooms.map((r) => (
                    <tr key={r.id}>
                      <td>
                        <strong>{r.roomNumber || r.code || `#${r.id}`}</strong>
                      </td>
                      <td>{r.buildingName || `#${r.buildingId}`}</td>
                      <td>{Number(r.monthlyPrice ?? r.price ?? 0).toLocaleString("vi-VN")} đ</td>
                      <td>
                        {Array.isArray(r.images) ? `${r.images.length}/3 ảnh` : "0/3 ảnh"}
                      </td>
                      <td>
                        <StatusBadge status={r.status} />
                      </td>
                      <td className="action-cell">
                        <button type="button" className="btn-sm btn-outline" onClick={() => handleEdit(r)}>
                          Sửa
                        </button>
                        <button type="button" className="btn-sm btn-danger" onClick={() => handleDelete(r.id)}>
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

        <div className="card">
          <h2 style={{ marginBottom: "14px" }}>
            {editingId ? `Sửa phòng #${editingId}` : "Thêm phòng mới"}
          </h2>
          <form onSubmit={handleSubmit} noValidate>
            <div className="form-group">
              <label>Mã / Số phòng *</label>
              <input name="roomNumber" value={form.roomNumber} onChange={handleChange} />
              {errors.roomNumber && <small className="error-text">{errors.roomNumber}</small>}
            </div>

            <div className="form-group">
              <label>Khu trọ / Tòa nhà *</label>
              <select name="buildingId" value={form.buildingId} onChange={handleChange}>
                {buildings.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.name}
                  </option>
                ))}
              </select>
              {errors.buildingId && <small className="error-text">{errors.buildingId}</small>}
            </div>

            <div className="form-group">
              <label>Loại phòng *</label>
              <select name="roomTypeId" value={form.roomTypeId} onChange={handleChange}>
                {roomTypes.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.name}
                  </option>
                ))}
              </select>
              {errors.roomTypeId && <small className="error-text">{errors.roomTypeId}</small>}
            </div>

            <div className="form-group">
              <label>Giá thuê / tháng (VNĐ) *</label>
              <input type="number" name="monthlyPrice" value={form.monthlyPrice} onChange={handleChange}/>
              {errors.monthlyPrice && <small className="error-text">{errors.monthlyPrice}</small>}
            </div>

            <div className="form-group">
              <label>Tiền đặt cọc (VNĐ) *</label>
              <input type="number" name="depositAmount" value={form.depositAmount} onChange={handleChange}/>
              {errors.depositAmount && (
                <small className="error-text">{errors.depositAmount}</small>
              )}
            </div>

            <div className="form-group">
              <label>Diện tích (m²) *</label>
              <input type="number" step="0.1" name="area" value={form.area} onChange={handleChange}/>
              {errors.area && <small className="error-text">{errors.area}</small>}
            </div>

            <div className="form-group">
              <label>Trạng thái</label>
              <select name="status" value={form.status} onChange={handleChange}>
                <option value="AVAILABLE">AVAILABLE</option>
                <option value="RENTED">RENTED</option>
                <option value="MAINTENANCE">MAINTENANCE</option>
              </select>
            </div>

            <div className="form-group">
              <label>Mô tả</label>
              <textarea name="description" rows="2" value={form.description} onChange={handleChange}/>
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
                      style={{
                          width: "100%",
                          height: "64px",
                          objectFit: "cover",
                          borderRadius: "6px",
                          display: "block",
                        }}
                      />
                      <div style={{
                        fontSize: "11px",
                        marginTop: "4px",
                        fontWeight: isChecked ? 700 : 500,
                        color: isChecked ? "#1d4ed8" : "#374151",
                      }}
                      >
                        {isChecked ? "✓ " : ""}
                        {asset.label}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <button type="submit" className="btn btn-primary" disabled={submitting}>
              {submitting ? "Đang lưu..." : editingId ? "Cập nhật phòng" : "Lưu phòng mới"}
            </button>
            {editingId && (
              <button type="button" className="btn btn-secondary" onClick={handleReset}>
                Hủy sửa
              </button>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}