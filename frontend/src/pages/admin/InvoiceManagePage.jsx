import { useEffect, useState } from "react";
import { billingService } from "../../services/billingService";
import { formatApiError } from "../../utils/errorMessage";
import AlertMessage from "../../components/common/AlertMessage";
import LoadingSpinner from "../../components/common/LoadingSpinner";
import StatusBadge from "../../components/common/StatusBadge";

export default function InvoiceManagePage() {
  const [invoices, setInvoices] = useState([]);
  const [contractCodeFilter, setContractCodeFilter] = useState("");
  const [selectedInvoice, setSelectedInvoice] = useState(null);
  const [payAmount, setPayAmount] = useState("");
  const [payError, setPayError] = useState("");
  const [loading, setLoading] = useState(false);
  const [paying, setPaying] = useState(false);
  const [alert, setAlert] = useState({ type: "info", message: "" });

  async function loadInvoices(code = contractCodeFilter) {
    setLoading(true);
    try {
      const data = await billingService.getAll(code.trim());
      setInvoices(Array.isArray(data) ? data : []);
    } catch (err) {
      setAlert({ type: "error", message: formatApiError(err, "Không thể tải danh sách hóa đơn.") });
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadInvoices();
  }, []);

  function openPaymentForm(invoice) {
    setSelectedInvoice(invoice);
    setPayAmount(invoice.totalAmount ?? "");
    setPayError("");
  }

  async function handlePaySubmit(e) {
    e.preventDefault();
    const numericAmount = Number(payAmount);
    if (!payAmount || Number.isNaN(numericAmount) || numericAmount <= 0) {
      setPayError("Số tiền thanh toán phải lớn hơn 0.");
      return;
    }

    setPaying(true);
    try {
      await billingService.pay(selectedInvoice.id, numericAmount);
      setAlert({
        type: "success",
        message: `Thanh toán hóa đơn ${selectedInvoice.invoiceCode || `#${selectedInvoice.id}`} thành công!`,
      });
      setSelectedInvoice(null);
      setPayAmount("");
      await loadInvoices();
    } catch (err) {
      setAlert({ type: "error", message: formatApiError(err, "Thanh toán hóa đơn thất bại.") });
    } finally {
      setPaying(false);
    }
  }

  return (
    <div>
      <h2 style={{ marginBottom: "16px" }}>Quản lý hóa đơn & thanh toán</h2>

      <AlertMessage type={alert.type} message={alert.message} onClose={() => setAlert({ type: "info", message: "" })}/>

      <div className="card" style={{ marginBottom: "16px" }}>
        <div className="filter-bar">
          <input type="text" placeholder="Lọc theo mã hợp đồng (VD: HD001)..." value={contractCodeFilter} 
          onChange={(e) => setContractCodeFilter(e.target.value)}/>
          <button type="button" className="btn btn-primary btn-inline" onClick={() => loadInvoices(contractCodeFilter)}>
            Lọc hóa đơn
          </button>
          {contractCodeFilter && (
            <button type="button" className="btn btn-secondary btn-inline" 
            onClick={() => {
                setContractCodeFilter("");
                loadInvoices("");
              }}
            >
              Xóa lọc
            </button>
          )}
        </div>

        {loading ? (
          <LoadingSpinner text="Đang tải danh sách hóa đơn..." />
        ) : invoices.length === 0 ? (
          <p style={{ color: "#6b7280", padding: "12px 0" }}>Không có hóa đơn nào.</p>
        ) : (
          <div className="table-responsive">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Mã HĐơn</th>
                  <th>Mã HĐồng</th>
                  <th>Phòng</th>
                  <th>Tổng tiền</th>
                  <th>Hạn thanh toán</th>
                  <th>Trạng thái</th>
                  <th>Thao tác</th>
                </tr>
              </thead>
              <tbody>
                {invoices.map((inv) => (
                  <tr key={inv.id}>
                    <td><strong>{inv.invoiceCode || `#${inv.id}`}</strong></td>
                    <td>{inv.contractCode || `#${inv.contractId}`}</td>
                    <td>{inv.roomNumber || (inv.roomId ? `#${inv.roomId}` : "-")}</td>
                    <td><strong>{Number(inv.totalAmount || 0).toLocaleString("vi-VN")} đ</strong></td>
                    <td>{inv.dueDate || "-"}</td>
                    <td><StatusBadge status={inv.status} /></td>
                    <td>
                      {inv.status !== "PAID" ? (
                        <button type="button" className="btn-sm btn-success-sm" onClick={() => openPaymentForm(inv)}>
                          Thanh toán
                        </button>
                      ) : (
                        <span style={{ color: "#15803d", fontSize: "13px" }}>Hoàn tất</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {selectedInvoice && (
        <div className="card" style={{ maxWidth: "480px" }}>
          <h3 style={{ marginBottom: "10px" }}>
            Thanh toán hóa đơn {selectedInvoice.invoiceCode || `#${selectedInvoice.id}`}
          </h3>
          <p style={{ marginBottom: "12px", fontSize: "14px", color: "#4b5563" }}>
            Tổng tiền hóa đơn:{" "}
            <strong>{Number(selectedInvoice.totalAmount || 0).toLocaleString("vi-VN")} đ</strong>
          </p>

          <form onSubmit={handlePaySubmit} noValidate>
            <div className="form-group">
              <label>Số tiền thanh toán (VNĐ) *</label>
              <input type="number" min="1" step="any" value={payAmount}
              onChange={(e) => {
                setPayAmount(e.target.value);
                setPayError("");
              }}
              />
              {payError && <small className="error-text">{payError}</small>}
            </div>

            <div style={{ display: "flex", gap: "10px" }}>
              <button type="submit" className="btn btn-success" disabled={paying}>
                {paying ? "Đang xử lý..." : "Xác nhận thanh toán"}
              </button>
              <button type="button" className="btn btn-secondary" onClick={() => setSelectedInvoice(null)}>
                Hủy
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}