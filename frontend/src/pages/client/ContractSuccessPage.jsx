import { Link, useLocation } from "react-router-dom";

export default function ContractSuccessPage() {
  const location = useLocation();
  const contract = location.state?.contract;

  return (
    <div className="card" style={{ maxWidth: "600px", margin: "0 auto" }}>
      <h2 style={{ color: "#15803d", marginBottom: "12px" }}>
        🎉 Lập hợp đồng thuê phòng thành công!
      </h2>

      {contract ? (
        <div style={{ lineHeight: "1.8", fontSize: "15px" }}>
          <p>
            <strong>Mã hợp đồng:</strong> {contract.contractCode}
          </p>
          <p>
            <strong>Phòng thuê:</strong> {contract.roomNumber} – {contract.buildingName}
          </p>
          <p>
            <strong>Thời hạn thuê:</strong> {contract.startDate} đến {contract.endDate}
          </p>
          <p>
            <strong>Giá thuê hàng tháng:</strong>{" "}
            {Number(contract.monthlyRent).toLocaleString("vi-VN")} đ
          </p>
          <p>
            <strong>Tiền đặt cọc:</strong>{" "}
            {Number(contract.depositAmount).toLocaleString("vi-VN")} đ
          </p>
          <p>
            <strong>Tổng giá trị hợp đồng:</strong>{" "}
            <span style={{ color: "#dc2626", fontWeight: 700 }}>
              {Number(contract.totalAmount).toLocaleString("vi-VN")} đ
            </span>
          </p>
          <p>
            <strong>Trạng thái:</strong> {contract.status}
          </p>
        </div>
      ) : (
        <p>Hợp đồng đã được ghi nhận vào hệ thống.</p>
      )}

      <Link to="/rooms" className="btn btn-primary" style={{ display: "inline-block", textAlign: "center", marginTop: "20px" }}>
        Quay lại danh sách phòng
      </Link>
    </div>
  );
}