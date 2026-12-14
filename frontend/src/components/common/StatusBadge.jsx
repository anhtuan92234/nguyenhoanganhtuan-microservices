const STATUS_MAP = {
  AVAILABLE: { label: "Còn trống", bg: "#dcfce7", color: "#166534" },
  RENTED: { label: "Đang thuê", bg: "#dbeafe", color: "#1e40af" },
  MAINTENANCE: { label: "Bảo trì", bg: "#fef3c7", color: "#92400e" },
  ACTIVE: { label: "Đang hiệu lực", bg: "#dcfce7", color: "#166534" },
  EXPIRED: { label: "Hết hạn", bg: "#f1f5f9", color: "#475569" },
  TERMINATED: { label: "Đã thanh lý", bg: "#fee2e2", color: "#991b1b" },
  PENDING: { label: "Chờ thanh toán", bg: "#fef3c7", color: "#92400e" },
  PAID: { label: "Đã thanh toán", bg: "#dcfce7", color: "#166534" },
  UNPAID: { label: "Chưa thanh toán", bg: "#fef3c7", color: "#92400e" },
  OVERDUE: { label: "Quá hạn", bg: "#fee2e2", color: "#991b1b" },
};

export default function StatusBadge({ status }) {
  const info = STATUS_MAP[status] || {
    label: status || "Không xác định",
    bg: "#e2e8f0",
    color: "#334155",
  };

  return (
    <span
      style={{
        display: "inline-block",
        padding: "4px 10px",
        borderRadius: "999px",
        fontSize: "12px",
        fontWeight: 600,
        backgroundColor: info.bg,
        color: info.color,
        whiteSpace: "nowrap",
      }}
    >
      {info.label}
    </span>
  );
}