# Hệ Thống Quản Lý Phòng Trọ & Cho Thuê (Kiến trúc Microservices)

## 1. Thông tin sinh viên & Đề tài
- **Họ tên sinh viên:** Nguyễn Hoàng Anh Tuấn
- **MSSV:** 2121110255
- **Đề tài:** Xây dựng hệ thống Quản lý phòng trọ / chung cư

## 2. Danh sách Microservices, Port và Database

| Thành phần / Service | Port | Database / Công nghệ | Chức năng chính |
| :--- | :---: | :--- | :--- |
| **Room Service** | `8081` | MySQL (`room_db`) | Quản lý khu trọ/tòa nhà, loại phòng, phòng, hình ảnh (tối đa 3 ảnh/phòng) và trạng thái phòng (`AVAILABLE`, `RENTED`, `MAINTENANCE`) |
| **Contract Service** | `8082` | SQL Server (`contract_db`) | Quản lý hợp đồng thuê phòng, người ở cùng, tính tổng tiền thuê, gia hạn hợp đồng và cập nhật trạng thái phòng |
| **Billing Service** | `8083` | MySQL (`billing_db`) | Tự động sinh hóa đơn từ sự kiện tạo hợp đồng, quản lý hóa đơn (`UNPAID`, `PAID`) và xử lý thanh toán |
| **Tenant Service** | `8084` | SQL Server (`tenant_db`) | Quản lý hồ sơ khách thuê (họ tên, SĐT, CCCD, email, trạng thái `ACTIVE`/`INACTIVE`) |
| **Frontend Web App** | `5173` | ReactJS (Vite) | Giao diện Client (xem/lọc phòng, chi tiết phòng, lập & tra cứu hợp đồng) và Admin (Dashboard, quản lý phòng, khu trọ, khách thuê, hợp đồng, hóa đơn) |
| **Message Broker** | `5672` | RabbitMQ (`15672` UI) | Truyền nhận sự kiện bất đồng bộ (`ContractCreatedEvent`, `PaymentCompletedEvent`) |

## 3. Công nghệ sử dụng
- **Backend:** Java 21, Spring Boot, Spring Data JPA, Spring Validation, Spring RestClient, Spring AMQP (RabbitMQ), Maven
- **Frontend:** ReactJS, React Router DOM, Axios, Vite, CSS3 Responsive
- **Database & Messaging:** MySQL, Microsoft SQL Server, RabbitMQ

## 4. Các chức năng & Quy trình nghiệp vụ đã hoàn thành
- **Quản lý danh mục (CRUD):** Khu trọ & loại phòng, phòng trọ & hình ảnh, khách thuê, hợp đồng thuê phòng, hóa đơn & thanh toán.
- **Quy trình nghiệp vụ chính (End-to-End):**
  1. **Thuê phòng:** Xem danh sách, tìm kiếm, lọc phòng trống (`AVAILABLE`) và xem chi tiết phòng.
  2. **Lập hợp đồng:** Kiểm tra phòng trống (`Room Service`) và khách thuê hợp lệ (`Tenant Service`) qua `RestClient` → Tạo hợp đồng `ACTIVE` → Chuyển trạng thái phòng sang `RENTED` → Phát sự kiện `ContractCreatedEvent` qua RabbitMQ.
  3. **Lập hóa đơn:** `Billing Service` lắng nghe `ContractCreatedEvent` và tự động khởi tạo hóa đơn `INV-<contractCode>` trạng thái `UNPAID`.
  4. **Thanh toán:** Kiểm tra hợp đồng `ACTIVE` → Xác nhận thanh toán đủ số tiền → Cập nhật hóa đơn sang `PAID` → Phát sự kiện `PaymentCompletedEvent` về `Contract Service`.

## 5. Hướng dẫn chạy nhanh
1. Khởi động MySQL (`3306`), SQL Server (`1433`) và RabbitMQ (`5672`).
2. Chạy lần lượt 4 backend services (`room-service`, `tenant-service`, `contract-service`, `billing-service`) bằng lệnh:
```bash ./mvnw spring-boot:run