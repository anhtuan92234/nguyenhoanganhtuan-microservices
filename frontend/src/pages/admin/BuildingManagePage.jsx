import { useEffect, useState } from "react";
import { buildingService } from "../../services/buildingService";
import { roomTypeService } from "../../services/roomTypeService";
import { formatApiError } from "../../utils/errorMessage";
import AlertMessage from "../../components/common/AlertMessage";
import LoadingSpinner from "../../components/common/LoadingSpinner";

export default function BuildingManagePage() {
  const [buildings, setBuildings] = useState([]);
  const [roomTypes, setRoomTypes] = useState([]);
  const [bForm, setBForm] = useState({ name: "", address: "", description: "", status: "ACTIVE" });
  const [tForm, setTForm] = useState({ name: "", amenities: "", description: "" });
  const [loading, setLoading] = useState(false);
  const [savingBuilding, setSavingBuilding] = useState(false);
  const [savingType, setSavingType] = useState(false);
  const [alert, setAlert] = useState({ type: "info", message: "" });

  async function loadData() {
    setLoading(true);
    try {
      const [bData, tData] = await Promise.all([
        buildingService.getAll(),
        roomTypeService.getAll(),
      ]);
      setBuildings(Array.isArray(bData) ? bData : []);
      setRoomTypes(Array.isArray(tData) ? tData : []);
    } catch (err) {
      setAlert({ type: "error", message: formatApiError(err, "Không thể tải khu trọ & loại phòng.") });
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  async function handleAddBuilding(e) {
    e.preventDefault();
    if (!bForm.name.trim() || !bForm.address.trim()) {
      setAlert({ type: "error", message: "Vui lòng nhập đầy đủ tên khu trọ và địa chỉ." });
      return;
    }

    setSavingBuilding(true);
    try {
      await buildingService.create({
        ...bForm,
        name: bForm.name.trim(),
        address: bForm.address.trim(),
      });
      setBForm({ name: "", address: "", description: "", status: "ACTIVE" });
      setAlert({ type: "success", message: "Thêm khu trọ thành công!" });
      await loadData();
    } catch (err) {
      setAlert({ type: "error", message: formatApiError(err, "Thêm khu trọ thất bại.") });
    } finally {
      setSavingBuilding(false);
    }
  }

  async function handleAddRoomType(e) {
    e.preventDefault();
    if (!tForm.name.trim()) {
      setAlert({ type: "error", message: "Vui lòng nhập tên loại phòng." });
      return;
    }

    setSavingType(true);
    try {
      await roomTypeService.create({
        ...tForm,
        name: tForm.name.trim(),
        amenities: tForm.amenities.trim(),
      });
      setTForm({ name: "", amenities: "", description: "" });
      setAlert({ type: "success", message: "Thêm loại phòng thành công!" });
      await loadData();
    } catch (err) {
      setAlert({ type: "error", message: formatApiError(err, "Thêm loại phòng thất bại.") });
    } finally {
      setSavingType(false);
    }
  }

  return (
    <div>
      <AlertMessage type={alert.type} message={alert.message} onClose={() => setAlert({ type: "info", message: "" })}/>

      {loading ? (
        <LoadingSpinner text="Đang tải dữ liệu khu trọ và loại phòng..." />
      ) : (
        <div className="booking-layout">
          <div className="card">
            <h2 style={{ marginBottom: "12px" }}>Khu trọ / Tòa nhà ({buildings.length})</h2>
            <form onSubmit={handleAddBuilding} style={{ marginBottom: "16px" }}>
              <div className="form-group">
                <label>Tên khu trọ *</label>
                <input
                  value={bForm.name}
                  onChange={(e) => setBForm({ ...bForm, name: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label>Địa chỉ *</label>
                <input
                  value={bForm.address}
                  onChange={(e) => setBForm({ ...bForm, address: e.target.value })}
                  required
                />
              </div>
              <button type="submit" className="btn btn-primary" disabled={savingBuilding}>
                {savingBuilding ? "Đang thêm..." : "+ Thêm khu trọ"}
              </button>
            </form>
            <ul style={{ paddingLeft: "18px", lineHeight: "1.8" }}>
              {buildings.map((b) => (
                <li key={b.id}>
                  <strong>{b.name}</strong> — {b.address} ({b.status})
                </li>
              ))}
            </ul>
          </div>

          <div className="card">
            <h2 style={{ marginBottom: "12px" }}>Loại phòng ({roomTypes.length})</h2>
            <form onSubmit={handleAddRoomType} style={{ marginBottom: "16px" }}>
              <div className="form-group">
                <label>Tên loại phòng *</label>
                <input value={tForm.name} onChange={(e) => setTForm({ ...tForm, name: e.target.value })} required/>
              </div>
              <div className="form-group">
                <label>Tiện ích</label>
                <input value={tForm.amenities} onChange={(e) => setTForm({ ...tForm, amenities: e.target.value })}/>
              </div>
              <button type="submit" className="btn btn-primary" disabled={savingType}>
                {savingType ? "Đang thêm..." : "+ Thêm loại phòng"}
              </button>
            </form>
            <ul style={{ paddingLeft: "18px", lineHeight: "1.8" }}>
              {roomTypes.map((t) => (
                <li key={t.id}>
                  <strong>{t.name}</strong> {t.amenities ? `(${t.amenities})` : ""}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}