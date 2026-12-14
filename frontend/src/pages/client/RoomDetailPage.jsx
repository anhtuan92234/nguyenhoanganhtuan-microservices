import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { roomService } from "../../services/roomService";
import { formatApiError } from "../../utils/errorMessage";
import LoadingSpinner from "../../components/common/LoadingSpinner";
import AlertMessage from "../../components/common/AlertMessage";
import StatusBadge from "../../components/common/StatusBadge";

const DEFAULT_ROOM_IMAGES = [
  "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=900&q=80",
];

export default function RoomDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [room, setRoom] = useState(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchDetail() {
      try {
        setLoading(true);
        const data = await roomService.getById(id);
        setRoom(data);
        setActiveIndex(0);
      } catch (err) {
        setError(formatApiError(err, "Không tìm thấy thông tin phòng!"));
      } finally {
        setLoading(false);
      }
    }
    fetchDetail();
  }, [id]);

  if (loading) {
    return (
      <div className="card">
        <LoadingSpinner text="Đang tải chi tiết phòng..." />
      </div>
    );
  }

  if (error || !room) {
    return (
      <div className="card">
        <AlertMessage type="error" message={error || "Phòng không tồn tại."} />
        <Link to="/rooms" className="btn btn-primary" style={{ display: "inline-block", width: "auto" }}>
          ← Quay lại danh sách phòng
        </Link>
      </div>
    );
  }

  const isAvailable = room.status === "AVAILABLE";
  const roomName = room.roomNumber || room.code || `#${room.id}`;
  const price = Number(room.monthlyPrice ?? room.price ?? 0);
  const deposit = Number(room.depositAmount ?? room.deposit ?? 0);

  const customImages = Array.isArray(room.images) ? room.images.filter(Boolean).slice(0, 3) : [];
  const gallery = [0, 1, 2].map((idx) => customImages[idx] || DEFAULT_ROOM_IMAGES[idx]);

  return (
    <div className="card" style={{ maxWidth: "760px", margin: "0 auto" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "8px",
          marginBottom: "14px",
        }}
      >
        <h1 style={{ fontSize: "24px", color: "#0f3a6d" }}>Chi tiết Phòng {roomName}</h1>
        <StatusBadge status={room.status} />
      </div>

      <div style={{ marginBottom: "18px" }}>
        <img src={gallery[activeIndex] || gallery[0]} alt={`Phòng ${roomName} - ảnh ${activeIndex + 1}`}
          style={{
            width: "100%",
            height: "320px",
            objectFit: "cover",
            borderRadius: "10px",
            border: "1px solid #e5e7eb",
          }}
        />

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "10px",
            marginTop: "10px",
          }}
        >
          {gallery.map((imgUrl, idx) => (
            <img key={idx} src={imgUrl} alt={`Ảnh ${idx + 1}`} onClick={() => setActiveIndex(idx)}
              style={{
                width: "100%",
                height: "92px",
                objectFit: "cover",
                borderRadius: "8px",
                cursor: "pointer",
                border: activeIndex === idx ? "2px solid #1d4ed8" : "1px solid #d1d5db",
                opacity: activeIndex === idx ? 1 : 0.78,
              }}
            />
          ))}
        </div>
      </div>

      <div className="price-text">{price.toLocaleString("vi-VN")} đ / tháng</div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "12px",
          margin: "16px 0",
          lineHeight: "1.7",
        }}
      >
        <p>
          <strong>Khu trọ / Tòa nhà:</strong> {room.buildingName || `#${room.buildingId}`}
        </p>
        <p>
          <strong>Loại phòng:</strong> {room.roomTypeName || `#${room.roomTypeId}`}
        </p>
        <p>
          <strong>Tiền đặt cọc:</strong> {deposit.toLocaleString("vi-VN")} đ
        </p>
        <p>
          <strong>Diện tích:</strong> {room.area ?? "—"} m²
        </p>
        <p>
          <strong>Tầng số:</strong> {room.floorNumber ?? "—"}
        </p>
        <p>
          <strong>Số người ở tối đa:</strong> {room.maxOccupants ?? 2} người
        </p>
      </div>

      <div
        style={{
          backgroundColor: "#f9fafb",
          padding: "12px",
          borderRadius: "8px",
          marginBottom: "20px",
        }}
      >
        <strong>Mô tả phòng:</strong>
        <p style={{ marginTop: "6px", color: "#4b5563" }}>
          {room.description || "Chưa có mô tả chi tiết cho phòng này."}
        </p>
      </div>

      <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
        <button type="button" className="btn btn-success" style={{ width: "auto", padding: "10px 20px" }}
          disabled={!isAvailable}
          onClick={() => navigate("/rooms", { state: { preselectedRoomId: room.id } })}
        >
          {isAvailable ? "📝 Lập hợp đồng thuê phòng này" : "Phòng hiện không khả dụng"}
        </button>

        <Link to="/rooms" className="btn"
          style={{
            width: "auto",
            padding: "10px 20px",
            backgroundColor: "#e5e7eb",
            color: "#1f2937",
          }}
        >
          ← Danh sách phòng
        </Link>
      </div>
    </div>
  );
}