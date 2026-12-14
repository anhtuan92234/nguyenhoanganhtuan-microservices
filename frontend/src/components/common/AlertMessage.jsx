export default function AlertMessage({ type = "info", message, onClose }) {
  if (!message) return null;

  const styles = {
    success: { background: "#dcfce7", color: "#166534", border: "1px solid #86efac" },
    error: { background: "#fee2e2", color: "#991b1b", border: "1px solid #fca5a5" },
    info: { background: "#e0f2fe", color: "#075985", border: "1px solid #7dd3fc" },
  };

  return (
    <div style={{...styles[type],
        padding: "12px 16px",
        borderRadius: "8px",
        marginBottom: "16px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        gap: "12px",
      }}
    >
      <span>{message}</span>
      {onClose && (
        <button type="button" onClick={onClose}
        style={{
            background: "transparent",
            border: "none",
            cursor: "pointer",
            fontWeight: "bold",
            color: "inherit",
          }}
        >
          ✕
        </button>
      )}
    </div>
  );
}