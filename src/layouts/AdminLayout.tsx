import { useState } from 'react';
import { Layout, Menu, Typography, Button, Dropdown } from 'antd';
import {
  DashboardOutlined, TeamOutlined, NotificationOutlined, 
  BugOutlined, LogoutOutlined, MenuUnfoldOutlined, 
  MenuFoldOutlined, UserOutlined,BarChartOutlined
} from '@ant-design/icons';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';

// 👇 1. Import ảnh logo từ thư mục assets
import logoApp from '../assets/logo.png';

const { Header, Sider, Content } = Layout;
const { Title } = Typography;

export default function AdminLayout() {
  const [collapsed, setCollapsed] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    { key: '/dashboard', icon: <DashboardOutlined />, label: 'Tổng quan' },
    { key: '/users', icon: <TeamOutlined />, label: 'Quản lý Người dùng' },
    { key: '/reports', icon: <BarChartOutlined />, label: 'Báo cáo & Thống kê' },
    { key: '/notifications', icon: <NotificationOutlined />, label: 'Gửi Thông báo' },
    { key: '/feedbacks', icon: <BugOutlined />, label: 'Phản hồi & Báo lỗi' },
  ];

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sider trigger={null} collapsible collapsed={collapsed} theme="light" style={{ boxShadow: '2px 0 8px 0 rgba(29,35,41,.05)' }}>
        
        {/* 👇 2. Khu vực chứa Logo và Tên App */}
        <div style={{ 
          height: 64, 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center',
          gap: 8 // Tạo khoảng cách giữa logo và chữ
        }}>
          {/* Hiện Logo (mixBlendMode giúp làm trong nền trắng của logo nếu có) */}
          <img src={logoApp} alt="Logo" style={{ height: 32, width: 32, objectFit: 'contain', mixBlendMode: 'multiply' }} />
          
          {/* Nếu KHÔNG thu gọn menu thì mới hiện chữ Admin Panel */}
          {!collapsed && (
            <Title level={4} style={{ margin: 0, color: '#1677ff' }}>Admin Panel</Title>
          )}
        </div>

        <Menu theme="light" mode="inline" selectedKeys={[location.pathname]} items={menuItems} onClick={({ key }) => navigate(key)} />
      </Sider>

      <Layout>
        <Header style={{ padding: 0, background: '#fff', display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingRight: 24, boxShadow: '0 1px 4px rgba(0,21,41,.08)' }}>
          <Button type="text" icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />} onClick={() => setCollapsed(!collapsed)} style={{ fontSize: '16px', width: 64, height: 64 }} />
          
          {/* 👇 Đã dọn dẹp lại code Đăng xuất cho chuẩn cú pháp */}
          <Dropdown 
            menu={{ 
              items: [
                { 
                  key: 'logout', 
                  icon: <LogoutOutlined />, 
                  label: 'Đăng xuất', 
                  danger: true, 
                  onClick: () => {
                    localStorage.removeItem('adminToken'); 
                    localStorage.removeItem('adminInfo');  
                    navigate('/login');                    
                  } 
                }
              ] 
            }} 
            placement="bottomRight"
          >
            <Button type="text" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <UserOutlined /> Quản trị viên
            </Button>
          </Dropdown>
        </Header>
        <Content style={{ margin: '24px 16px', padding: 24, background: '#fff', borderRadius: 8, overflow: 'auto' }}>
          <Outlet /> 
        </Content>
      </Layout>
    </Layout>
  );
}