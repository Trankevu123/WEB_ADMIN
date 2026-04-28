import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import AdminLayout from './layouts/AdminLayout';

// 1. Import các trang từ thư mục pages
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import UsersManagement from './pages/UsersManagement';
import Notifications from './pages/Notifications';
import FeedbacksManagement from './pages/FeedbacksManagement';
import Reports from './pages/Reports';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Tuyến đường (Route) không cần khung Layout */}
        <Route path="/login" element={<Login />} />
        
        {/* Tự động chuyển hướng từ "/" sang "/login" */}
        <Route path="/" element={<Navigate to="/login" replace />} />

        {/* Tuyến đường CÓ khung AdminLayout bảo vệ */}
        <Route element={<AdminLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/users" element={<UsersManagement />} />
          <Route path="/notifications" element={<Notifications />} />
          <Route path="/feedbacks" element={<FeedbacksManagement />} />
          <Route path="/reports" element={<Reports />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}