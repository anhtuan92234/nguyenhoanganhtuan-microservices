import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { roomService } from "../../services/roomService";
import { contractService } from "../../services/contractService";
import { formatApiError } from "../../utils/errorMessage";
import RoomCard from "../../components/RoomCard";
import ContractDraftPanel from "../../components/ContractDraftPanel";

export default function RoomListPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const preselectedRoomId = location.state?.preselectedRoomId;

  const [rooms, setRooms] = useState([]);
  const [statusFilter, setStatusFilter] = useState("");
  const [searchText, setSearchText] = useState("");
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    contractCode: "HD-2026-" + Math.floor(100 + Math.random() * 900),
    primaryTenantId: 1,
    tenantFullName: "",
    idCardNumber: "",
    startDate: "2026-12-01",
    endDate: "2027-06-01",
    depositAmount: 0,
    notes: "",
  });

  useEffect(() => {
    async function loadRooms() {
      try {
        const data = await roomService.getAll(statusFilter || undefined);
        setRooms(data);
        if (preselectedRoomId) {
          const found = data.find((r) => r.id === preselectedRoomId && r.status === "AVAILABLE");
          if (found) {
            setSelectedRoom(found);
            setFormData((prev) => ({ ...prev, depositAmount: found.depositAmount || 0 }));
          }
        }
      } catch (error) {
        alert(formatApiError(error, "Không thể tải danh sách phòng từ Room Service!"));
      }
    }
    loadRooms();
  }, [statusFilter, preselectedRoomId]);

  function handleSelectRoom(room) {
    setSelectedRoom(room);
    setFormData((prev) => ({
      ...prev,
      depositAmount: room.depositAmount || 0,
    }));
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  async function handleCreateContract(e) {
    e.preventDefault();
    if (!selectedRoom) {
      alert("Vui lòng chọn phòng cần thuê!");
      return;
    }

    const contractData = {
      contractCode: formData.contractCode,
      roomId: selectedRoom.id,
      primaryTenantId: Number(formData.primaryTenantId),
      startDate: formData.startDate,
      endDate: formData.endDate,
      depositAmount: Number(formData.depositAmount),
      notes: formData.notes,
      occupants: [
        {
          tenantId: Number(formData.primaryTenantId),
          fullName: formData.tenantFullName,
          idCardNumber: formData.idCardNumber,
          isPrimaryHolder: true,
          joinedDate: formData.startDate,
        },
      ],
    };

    try {
      setLoading(true);
      const result = await contractService.create(contractData);
      navigate("/contract-success", { state: { contract: result } });
    } catch (error) {
      alert(formatApiError(error, "Không thể lập hợp đồng thuê phòng!"));
    } finally {
      setLoading(false);
    }
  }

  const visibleRooms = rooms.filter((room) => {
    if (!searchText.trim()) return true;
    const q = searchText.trim().toLowerCase();
    return (
      String(room.roomNumber || "").toLowerCase().includes(q) ||
      String(room.buildingName || "").toLowerCase().includes(q) ||
      String(room.roomTypeName || "").toLowerCase().includes(q)
    );
  });

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "12px", marginBottom: "16px" }}>
        <h2 style={{ fontSize: "22px" }}>Danh sách phòng trọ</h2>

        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
          <input type="text" value={searchText} onChange={(e) => setSearchText(e.target.value)}
            placeholder="Tìm số phòng, khu trọ, loại phòng..."
            style={{ padding: "8px 12px", borderRadius: "6px", border: "1px solid #d1d5db" }}
          />

          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}
            style={{ padding: "8px 12px", borderRadius: "6px", border: "1px solid #d1d5db" }}
          >
            <option value="">Tất cả trạng thái</option>
            <option value="AVAILABLE">Còn trống (AVAILABLE)</option>
            <option value="RENTED">Đã thuê (RENTED)</option>
            <option value="MAINTENANCE">Bảo trì (MAINTENANCE)</option>
          </select>
        </div>
      </div>

      <div className="booking-layout">
        <div className="room-grid">
          {visibleRooms.map((room) => (
            <RoomCard key={room.id} room={room} isSelected={selectedRoom?.id === room.id} onSelectRoom={handleSelectRoom}/>
          ))}
        </div>

        <ContractDraftPanel selectedRoom={selectedRoom} formData={formData} onChange={handleChange}
          onSubmit={handleCreateContract}
          loading={loading}
          onClearRoom={() => setSelectedRoom(null)}
        />
      </div>
    </div>
  );
}