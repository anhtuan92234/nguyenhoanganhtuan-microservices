export default function LoadingSpinner({ text = "Đang tải dữ liệu..." }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: "10px",
        padding: "24px",
        color: "#475569",
      }}
    >
      <span className="spinner" />
      <span>{text}</span>
    </div>
  );
}