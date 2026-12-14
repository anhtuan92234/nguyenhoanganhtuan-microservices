const STORAGE_KEY = "mock_current_user";

const defaultAdminUser = {
  id: 1,
  username: "admin",
  fullName: "Quản trị viên",
  role: "Admin",
};

const sampleUsers = {
  Admin: defaultAdminUser,
  Tenant: {
    id: 2,
    username: "nguyenvana",
    fullName: "Nguyễn Văn A",
    role: "Tenant",
  },
};

export const getCurrentUser = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return JSON.parse(saved);
  } catch {
    // Bỏ qua lỗi storage nếu có
  }
  return defaultAdminUser;
};

export const switchMockRole = (role) => {
  const user = sampleUsers[role] || defaultAdminUser;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
  return user;
};