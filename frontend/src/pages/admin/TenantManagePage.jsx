import { useEffect, useState } from "react";
import { tenantService } from "../../services/tenantService";
import { formatApiError } from "../../utils/errorMessage";
import AlertMessage from "../../components/common/AlertMessage";
import LoadingSpinner from "../../components/common/LoadingSpinner";
import StatusBadge from "../../components/common/StatusBadge";

const EMPTY_FORM = {
  tenantCode: "",
  fullName: "",
  phone: "",
  email: "",
  idCardNumber: "",
  hometown: "",
  dateOfBirth: "",
  moveInDate: "",
  status: "ACTIVE",
  notes: "",
};

function validateTenant(form) {
  const errors = {};
  if (!form.tenantCode.trim()) errors.tenantCode = "Vui lòng nhập mã khách thuê.";
  else if (form.tenantCode.trim().length > 30) errors.tenantCode = "Tối đa 30 ký tự.";

  if (!form.fullName.trim()) errors.fullName = "Vui lòng nhập họ tên khách thuê.";
  else if (form.fullName.trim().length > 120) errors.fullName = "Tối đa 120 ký tự.";

  if (!/^[0-9]{9,15}$/.test(form.phone.trim())) {
    errors.phone = "Số điện thoại phải gồm 9-15 chữ số.";
  }

  if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
    errors.email = "Email không hợp lệ.";
  }

  if (!/^[0-9]{9,12}$/.test(form.idCardNumber.trim())) {
    errors.idCardNumber = "Số CCCD/CMND phải gồm 9-12 chữ số.";
  }
  return errors;
}

export default function TenantManagePage() {
  const [tenants, setTenants] = useState([]);
  const [keyword, setKeyword] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [form, setForm] = useState(EMPTY_FORM);
  const [editingId, setEditingId] = useState(null);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [alert, setAlert] = useState({ type: "info", message: "" });

  async function loadTenants(customKeyword = keyword, customStatus = statusFilter) {
    setLoading(true);
    try {
      const data = await tenantService.getAll({
        keyword: customKeyword.trim(),
        status: customStatus,
      });
      setTenants(Array.isArray(data) ? data : []);
    } catch (err) {
      setAlert({ type: "error", message: formatApiError(err, "Không thể tải danh sách khách thuê.") });
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadTenants();
  }, []);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  }

  function handleEdit(tenant) {
    setEditingId(tenant.id);
    setErrors({});
    setForm({
      tenantCode: tenant.tenantCode || "",
      fullName: tenant.fullName || "",
      phone: tenant.phone || "",
      email: tenant.email || "",
      idCardNumber: tenant.idCardNumber || "",
      hometown: tenant.hometown || "",
      dateOfBirth: tenant.dateOfBirth || "",
      moveInDate: tenant.moveInDate || "",
      status: tenant.status || "ACTIVE",
      notes: tenant.notes || "",
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleCancelEdit() {
    setEditingId(null);
    setErrors({});
    setForm(EMPTY_FORM);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const validationErrors = validateTenant(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setAlert({ type: "error", message: "Vui lòng kiểm tra lại các trường nhập liệu." });
      return;
    }

    const payload = {
      tenantCode: form.tenantCode.trim(),
      fullName: form.fullName.trim(),
      phone: form.phone.trim(),
      email: form.email.trim() || null,
      idCardNumber: form.idCardNumber.trim(),
      hometown: form.hometown.trim() || null,
      dateOfBirth: form.dateOfBirth || null,
      moveInDate: form.moveInDate || null,
      status: form.status || "ACTIVE",
      notes: form.notes.trim() || null,
    };

    setSubmitting(true);
    try {
      if (editingId) {
        await tenantService.update(editingId, payload);
        setAlert({ type: "success", message: "Cập nhật thông tin khách thuê thành công!" });
      } else {
        await tenantService.create(payload);
        setAlert({ type: "success", message: "Thêm khách thuê mới thành công!" });
      }
      handleCancelEdit();
      await loadTenants();
    } catch (err) {
      setAlert({ type: "error", message: formatApiError(err, "Lưu khách thuê thất bại.") });
    } finally {
      setSubmitting(false);
    }
  }

  async function handleDelete(id) {
    if (!window.confirm("Bạn có chắc muốn xóa khách thuê này?")) return;
    try {
      await tenantService.delete(id);
      setAlert({ type: "success", message: "Đã xóa khách thuê." });
      await loadTenants();
    } catch (err) {
      setAlert({ type: "error", message: formatApiError(err, "Không thể xóa khách thuê.") });
    }
  }

  return (
    <div>
      <h2 style={{ marginBottom: "16px" }}>Quản lý khách thuê</h2>

      <AlertMessage type={alert.type} message={alert.message} onClose={() => setAlert({ type: "info", message: "" })}/>

      <div className="booking-layout">
        <div className="card">
          <div className="filter-bar">
            <input type="text" placeholder="Tìm theo tên, mã, SĐT, CCCD..." value={keyword} onChange={(e) => setKeyword(e.target.value)}/>
            <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
              <option value="">Tất cả trạng thái</option>
              <option value="ACTIVE">Đang hoạt động</option>
              <option value="INACTIVE">Ngừng thuê</option>
            </select>
            <button type="button" className="btn btn-primary btn-inline" onClick={() => loadTenants(keyword, statusFilter)}>
              Tìm kiếm
            </button>
          </div>

          {
          loading ? (<LoadingSpinner text="Đang tải danh sách khách thuê..." />) 
          : tenants.length === 0 ? (
          <p style={{ color: "#6b7280", padding: "16px 0" }}>Không có khách thuê nào.</p>
        ) : (
            <div className="table-responsive">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Mã</th>
                    <th>Họ tên</th>
                    <th>SĐT</th>
                    <th>CCCD/CMND</th>
                    <th>Trạng thái</th>
                    <th>Thao tác</th>
                  </tr>
                </thead>
                <tbody>
                  {tenants.map((t) => (
                    <tr key={t.id}>
                      <td><strong>{t.tenantCode}</strong></td>
                      <td>{t.fullName}</td>
                      <td>{t.phone}</td>
                      <td>{t.idCardNumber}</td>
                      <td><StatusBadge status={t.status} /></td>
                      <td className="action-cell">
                        <button type="button" className="btn-sm btn-outline" onClick={() => handleEdit(t)}>
                          Sửa
                        </button>
                        <button type="button" className="btn-sm btn-danger" onClick={() => handleDelete(t.id)}>
                          Xóa
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <div className="card">
          <h3 style={{ marginBottom: "12px" }}>
            {editingId ? "Cập nhật khách thuê" : "Thêm khách thuê mới"}
          </h3>

          <form onSubmit={handleSubmit} noValidate>
            <div className="form-group">
              <label>Mã khách thuê *</label>
              <input name="tenantCode" value={form.tenantCode} onChange={handleChange} />
              {errors.tenantCode && <small className="error-text">{errors.tenantCode}</small>}
            </div>

            <div className="form-group">
              <label>Họ và tên *</label>
              <input name="fullName" value={form.fullName} onChange={handleChange} />
              {errors.fullName && <small className="error-text">{errors.fullName}</small>}
            </div>

            <div className="form-group">
              <label>Số điện thoại *</label>
              <input name="phone" value={form.phone} onChange={handleChange} />
              {errors.phone && <small className="error-text">{errors.phone}</small>}
            </div>

            <div className="form-group">
              <label>Email</label>
              <input name="email" value={form.email} onChange={handleChange} />
              {errors.email && <small className="error-text">{errors.email}</small>}
            </div>

            <div className="form-group">
              <label>Số CCCD/CMND *</label>
              <input name="idCardNumber" value={form.idCardNumber} onChange={handleChange} />
              {errors.idCardNumber && <small className="error-text">{errors.idCardNumber}</small>}
            </div>

            <div className="form-group">
              <label>Quê quán</label>
              <input name="hometown" value={form.hometown} onChange={handleChange} />
            </div>

            <div className="form-group">
              <label>Ngày sinh</label>
              <input type="date" name="dateOfBirth" value={form.dateOfBirth} onChange={handleChange} />
            </div>

            <div className="form-group">
              <label>Ngày dọn vào</label>
              <input type="date" name="moveInDate" value={form.moveInDate} onChange={handleChange} />
            </div>

            <div className="form-group">
              <label>Trạng thái</label>
              <select name="status" value={form.status} onChange={handleChange}>
                <option value="ACTIVE">Đang hoạt động</option>
                <option value="INACTIVE">Ngừng thuê</option>
              </select>
            </div>

            <div className="form-group">
              <label>Ghi chú</label>
              <textarea rows="2" name="notes" value={form.notes} onChange={handleChange} />
            </div>

            <button type="submit" className="btn btn-primary" disabled={submitting}>
              {submitting ? "Đang lưu..." : editingId ? "Lưu cập nhật" : "Thêm khách thuê"}
            </button>

            {editingId && (
              <button type="button" className="btn btn-secondary" onClick={handleCancelEdit}>
                Hủy chỉnh sửa
              </button>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}