import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { roomService } from "../../services/roomService";
import { contractService } from "../../services/contractService";
import RoomCard from "../../components/RoomCard";
import ContractDraftPanel from "../../components/ContractDraftPanel";

export default function RoomListPage() {
  const navigate = useNavigate();
  const [rooms, setRooms] = useState([]);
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
    fetchRooms();
  }, []);

  async function fetchRooms() {
    try {
      const data = await roomService.getAll();
      setRooms(data);
    } catch (error) {
      alert(error.response?.data?.message || "Không thể tải danh sách phòng từ Room Service!");
    }
  }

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
      const backendMsg = error.response?.data?.message;
      const fieldErrors = error.response?.data?.errors;
      if (fieldErrors) {
        const detail = Object.values(fieldErrors).join("\n");
        alert(`${backendMsg}:\n${detail}`);
      } else {
        alert(backendMsg || "Không thể lập hợp đồng thuê phòng!");
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <h2 style={{ fontSize: "22px", marginBottom: "16px" }}>Danh sách phòng trọ</h2>
      <div className="booking-layout">
        <div className="room-grid">
          {rooms.map((room) => (
            <RoomCard key={room.id} room={room} isSelected={selectedRoom?.id === room.id} onSelectRoom={handleSelectRoom}/>
          ))}
        </div>

        <ContractDraftPanel selectedRoom={selectedRoom} formData={formData} onChange={handleChange} onSubmit={handleCreateContract}
          loading={loading}
          onClearRoom={() => setSelectedRoom(null)}
        />
      </div>
    </div>
  );
}