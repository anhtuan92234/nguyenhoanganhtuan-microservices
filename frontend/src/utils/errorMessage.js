export function formatApiError(error, fallback = "Đã xảy ra lỗi xử lý!") {
  const data = error?.response?.data;
  if (!data || typeof data !== "object") return fallback;

  if (data.errors && typeof data.errors === "object") {
    const details = Object.values(data.errors).filter((value) => typeof value === "string" && value.trim()).join("\n");
    if (details) return `${data.message || "Dữ liệu không hợp lệ"}:\n${details}`;
  }

  // Chỉ hiển thị message do API chuẩn hóa; không hiển thị stack trace hoặc response thô.
  return typeof data.message === "string" && data.message.trim() ? data.message : fallback;
}