import { BrowserRouter, Route, Routes } from "react-router-dom";
import ClientLayout from "../layouts/ClientLayout";
import AdminLayout from "../layouts/AdminLayout";
import HomePage from "../pages/client/HomePage";
import RoomListPage from "../pages/client/RoomListPage";
import RoomDetailPage from "../pages/client/RoomDetailPage";
import ContractLookupPage from "../pages/client/ContractLookupPage";
import ContractSuccessPage from "../pages/client/ContractSuccessPage";
import DashboardPage from "../pages/admin/DashboardPage";
import RoomManagePage from "../pages/admin/RoomManagePage";
import BuildingManagePage from "../pages/admin/BuildingManagePage";
import ContractManagePage from "../pages/admin/ContractManagePage";
import TenantManagePage from "../pages/admin/TenantManagePage";
import InvoiceManagePage from "../pages/admin/InvoiceManagePage";

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<ClientLayout />}>
          <Route index element={<HomePage />} />
          <Route path="rooms" element={<RoomListPage />} />
          <Route path="rooms/:id" element={<RoomDetailPage />} />
          <Route path="contracts" element={<ContractLookupPage />} />
          <Route path="contract-success" element={<ContractSuccessPage />} />
        </Route>

        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<DashboardPage />} />
          <Route path="rooms" element={<RoomManagePage />} />
          <Route path="buildings" element={<BuildingManagePage />} />
          <Route path="tenants" element={<TenantManagePage />} />
          <Route path="contracts" element={<ContractManagePage />} />
          <Route path="invoices" element={<InvoiceManagePage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}