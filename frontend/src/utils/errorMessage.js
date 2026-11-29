export function formatApiError(error, fallback = "Đã xảy ra lỗi xử lý!") {
  const data = error.response?.data;
  if (!data) return fallback;
  if (data.errors && typeof data.errors === "object") {
    const details = Object.values(data.errors).join("\n");
    return `${data.message || "Dữ liệu không hợp lệ"}:\n${details}`;
  }
  return data.message || fallback;
}