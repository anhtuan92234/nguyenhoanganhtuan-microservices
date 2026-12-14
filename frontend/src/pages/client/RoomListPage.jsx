import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { roomService } from "../../services/roomService";
import { contractService } from "../../services/contractService";
import { formatApiError } from "../../utils/errorMessage";
import RoomCard from "../../components/RoomCard";
import ContractDraftPanel from "../../components/ContractDraftPanel";
import AlertMessage from "../../components/common/AlertMessage";
import LoadingSpinner from "../../components/common/LoadingSpinner";

export default function RoomListPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const preselectedRoomId = location.state?.preselectedRoomId;

  const [rooms, setRooms] = useState([]);
  const [statusFilter, setStatusFilter] = useState("");
  const [searchText, setSearchText] = useState("");
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [fetchingRooms, setFetchingRooms] = useState(false);
  const [loading, setLoading] = useState(false);
  const [alert, setAlert] = useState({ type: "info", message: "" });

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
      setFetchingRooms(true);
      try {
        const data = await roomService.getAll(statusFilter || undefined);
        const list = Array.isArray(data) ? data : [];
        setRooms(list);
        if (preselectedRoomId) {
          const found = list.find((r) => r.id === preselectedRoomId && r.status === "AVAILABLE");
          if (found) {
            setSelectedRoom(found);
            setFormData((prev) => ({ ...prev, depositAmount: found.depositAmount || 0 }));
          }
        }
      } catch (error) {
        setAlert({
          type: "error",
          message: formatApiError(error, "Không thể tải danh sách phòng từ Room Service!"),
        });
      } finally {
        setFetchingRooms(false);
      }
    }
    loadRooms();
  }, [statusFilter, preselectedRoomId]);

  function handleSelectRoom(room) {
    setSelectedRoom(room);
    setAlert({ type: "info", message: "" });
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
      setAlert({ type: "error", message: "Vui lòng chọn phòng còn trống cần thuê!" });
      return;
    }
    if (!formData.tenantFullName.trim()) {
      setAlert({ type: "error", message: "Vui lòng nhập họ tên người thuê chính!" });
      return;
    }
    if (formData.startDate && formData.endDate && formData.endDate <= formData.startDate) {
      setAlert({ type: "error", message: "Ngày kết thúc hợp đồng phải sau ngày bắt đầu!" });
      return;
    }

    const contractData = {
      contractCode: formData.contractCode.trim(),
      roomId: selectedRoom.id,
      primaryTenantId: Number(formData.primaryTenantId),
      startDate: formData.startDate,
      endDate: formData.endDate,
      depositAmount: Number(formData.depositAmount),
      notes: formData.notes.trim(),
      occupants: [
        {
          tenantId: Number(formData.primaryTenantId),
          fullName: formData.tenantFullName.trim(),
          idCardNumber: formData.idCardNumber.trim(),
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
      setAlert({
        type: "error",
        message: formatApiError(error, "Không thể lập hợp đồng thuê phòng!"),
      });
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
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "12px",
          marginBottom: "16px",
        }}
      >
        <h2 style={{ fontSize: "22px" }}>Danh sách phòng trọ</h2>

        <div className="filter-bar" style={{ marginBottom: 0 }}>
          <input type="text" value={searchText} onChange={(e) => setSearchText(e.target.value)}
            placeholder="Tìm số phòng, khu trọ, loại phòng..."
          />

          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
            <option value="">Tất cả trạng thái</option>
            <option value="AVAILABLE">Còn trống (AVAILABLE)</option>
            <option value="RENTED">Đã thuê (RENTED)</option>
            <option value="MAINTENANCE">Bảo trì (MAINTENANCE)</option>
          </select>
        </div>
      </div>

      <AlertMessage type={alert.type} message={alert.message} onClose={() => setAlert({ type: "info", message: "" })}/>

      <div className="booking-layout">
        {fetchingRooms ? (
          <div className="card">
            <LoadingSpinner text="Đang tải danh sách phòng..." />
          </div>
        ) : visibleRooms.length === 0 ? (
          <div className="card">
            <p style={{ color: "#6b7280" }}>Không có phòng phù hợp với bộ lọc.</p>
          </div>
        ) : (
          <div className="room-grid">
            {visibleRooms.map((room) => (
              <RoomCard
                key={room.id}
                room={room}
                isSelected={selectedRoom?.id === room.id}
                onSelectRoom={handleSelectRoom}
              />
            ))}
          </div>
        )}

        <ContractDraftPanel selectedRoom={selectedRoom} formData={formData} onChange={handleChange} 
        onSubmit={handleCreateContract}
        loading={loading}
        onClearRoom={() => setSelectedRoom(null)}
        />
      </div>
    </div>
  );
}