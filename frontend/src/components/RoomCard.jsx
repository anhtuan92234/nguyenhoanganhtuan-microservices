import { Link } from "react-router-dom";

const FALLBACK_IMAGE = "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=80";

export default function RoomCard({ room, isSelected, onSelectRoom }) {
  const isAvailable = room.status === "AVAILABLE";
  const roomName = room.roomNumber || room.code || `#${room.id}`;
  const price = Number(room.monthlyPrice ?? room.price ?? 0);
  const deposit = Number(room.depositAmount ?? room.deposit ?? 0);
  const coverImage =
    Array.isArray(room.images) && room.images.length > 0 && room.images[0]
      ? room.images[0]
      : FALLBACK_IMAGE;

  return (
    <div
      className="card"
      style={{
        borderColor: isSelected ? "#1d4ed8" : "#e5e7eb",
        borderWidth: isSelected ? "2px" : "1px",
        padding: 0,
        overflow: "hidden",
      }}
    >
      <Link to={`/rooms/${room.id}`}>
        <img src={coverImage} alt={`Phòng ${roomName}`} style={{ width: "100%", height: "160px", objectFit: "cover", display: "block" }}/>
      </Link>

      <div style={{ padding: "14px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <h3>
            <Link to={`/rooms/${room.id}`} style={{ color: "#0f3a6d" }}>
              Phòng {roomName}
            </Link>
          </h3>
          <span className={`badge ${isAvailable ? "badge-available" : "badge-rented"}`}>
            {isAvailable ? "Còn trống" : room.status}
          </span>
        </div>

        <p style={{ fontSize: "13px", color: "#6b7280", marginTop: "6px" }}>
          {room.buildingName} • {room.roomTypeName}
        </p>
        <p style={{ fontSize: "13px", color: "#6b7280", marginTop: "4px" }}>
          Diện tích: {room.area ?? "—"} m² • Tối đa {room.maxOccupants ?? 2} người
        </p>

        <div className="price-text">
          {price.toLocaleString("vi-VN")} đ / tháng
        </div>

        <p style={{ fontSize: "12px", color: "#4b5563" }}>
          Tiền cọc: {deposit.toLocaleString("vi-VN")} đ
        </p>

        <div style={{ display: "flex", gap: "8px", marginTop: "10px" }}>
          <button type="button" className="btn btn-primary" style={{ marginTop: 0, flex: 1 }} disabled={!isAvailable} 
          onClick={() => onSelectRoom(room)}
          >
            {isSelected ? "✓ Đang chọn" : "Chọn thuê"}
          </button>

          <Link to={`/rooms/${room.id}`} className="btn" style={{
              marginTop: 0,
              width: "auto",
              backgroundColor: "#f3f4f6",
              color: "#1f2937",
              display: "inline-flex",
              alignItems: "center",
            }}
          >
            Chi tiết
          </Link>
        </div>
      </div>
    </div>
  );
}