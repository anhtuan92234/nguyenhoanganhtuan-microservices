import { useEffect, useState } from "react";
import { buildingService } from "../../services/buildingService";
import { roomTypeService } from "../../services/roomTypeService";
import { formatApiError } from "../../utils/errorMessage";

export default function BuildingManagePage() {
  const [buildings, setBuildings] = useState([]);
  const [roomTypes, setRoomTypes] = useState([]);
  const [bForm, setBForm] = useState({ name: "", address: "", description: "", status: "ACTIVE" });
  const [tForm, setTForm] = useState({ name: "", amenities: "", description: "" });

  async function loadData() {
    try {
      const [bData, tData] = await Promise.all([buildingService.getAll(), roomTypeService.getAll()]);
      setBuildings(bData);
      setRoomTypes(tData);
    } catch (err) {
      alert(formatApiError(err));
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  async function handleAddBuilding(e) {
    e.preventDefault();
    try {
      await buildingService.create(bForm);
      setBForm({ name: "", address: "", description: "", status: "ACTIVE" });
      loadData();
    } catch (err) {
      alert(formatApiError(err));
    }
  }

  async function handleAddRoomType(e) {
    e.preventDefault();
    try {
      await roomTypeService.create(tForm);
      setTForm({ name: "", amenities: "", description: "" });
      loadData();
    } catch (err) {
      alert(formatApiError(err));
    }
  }

  return (
    <div className="booking-layout">
      <div className="card">
        <h2 style={{ marginBottom: "12px" }}>Khu trọ / Tòa nhà ({buildings.length})</h2>
        <form onSubmit={handleAddBuilding} style={{ marginBottom: "16px" }}>
          <div className="form-group">
            <label>Tên khu trọ *</label>
            <input value={bForm.name} onChange={(e) => setBForm({ ...bForm, name: e.target.value })} required/>
          </div>
          <div className="form-group">
            <label>Địa chỉ *</label>
            <input value={bForm.address} onChange={(e) => setBForm({ ...bForm, address: e.target.value })} required/>
          </div>
          <button type="submit" className="btn btn-primary">
            + Thêm khu trọ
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
          <button type="submit" className="btn btn-primary">
            + Thêm loại phòng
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
  );
}