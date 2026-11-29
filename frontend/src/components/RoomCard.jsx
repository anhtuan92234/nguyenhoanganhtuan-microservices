export default function RoomCard({ room, isSelected, onSelectRoom }) {
  const isAvailable = room.status === "AVAILABLE";

  return (
    <div
      className="card"
      style={{
        borderColor: isSelected ? "#1d4ed8" : "#e5e7eb",
        borderWidth: isSelected ? "2px" : "1px",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h3>Phòng {room.roomNumber}</h3>
        <span className={`badge ${isAvailable ? "badge-available" : "badge-rented"}`}>
          {isAvailable ? "Còn trống" : "Đã thuê"}
        </span>
      </div>

      <p style={{ fontSize: "13px", color: "#6b7280", marginTop: "6px" }}>
        {room.buildingName} • {room.roomTypeName}
      </p>
      <p style={{ fontSize: "13px", color: "#6b7280", marginTop: "4px" }}>
        Diện tích: {room.area} m² • Tối đa {room.maxOccupants} người
      </p>

      <div className="price-text">
        {Number(room.monthlyPrice).toLocaleString("vi-VN")} đ / tháng
      </div>

      <p style={{ fontSize: "12px", color: "#4b5563" }}>
        Tiền cọc: {Number(room.depositAmount).toLocaleString("vi-VN")} đ
      </p>

      <button className="btn btn-primary" disabled={!isAvailable} onClick={() => onSelectRoom(room)}>
        {isSelected ? "✓ Đang chọn phòng này" : "Chọn thuê phòng"}
      </button>
    </div>
  );
}