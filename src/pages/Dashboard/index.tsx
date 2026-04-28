import { useState, useEffect } from 'react';
import { Row, Col, Card, Statistic, Typography, Table, message, Spin } from 'antd'; // 👈 Đã xóa import Tag vì không dùng ở đây nữa
import { 
  UserOutlined, 
  TransactionOutlined, 
  WalletOutlined, 
  AlertOutlined,
  ArrowUpOutlined,
  TeamOutlined, 
  BugOutlined   
} from '@ant-design/icons';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend
} from 'recharts';

import { adminApi } from '../../services/admin.api';
// 👇 Import Type và Columns bạn vừa tách ra
import type { DashboardStats } from '../../types/dashboard.types';
import { userColumns, feedbackColumns } from './columns';

const { Title } = Typography;

export default function Dashboard() {
  const [loading, setLoading] = useState(true);
  
  // 👇 Gắn type <DashboardStats> vào State, code siêu ngắn gọn và an toàn
  const [dashboardData, setDashboardData] = useState<DashboardStats>({
    kpi: {
      totalUsers: 0,
      totalTransactions: 0,
      totalMoneyFlow: 0,
      pendingFeedbacks: 0
    },
    recentUsers: [],
    charts: { 
      userGrowth: [], 
      transactionRatio: []
    },
    recentFeedbacks: [] 
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const res = await adminApi.getDashboardStats();
        
        // Cập nhật và ép kiểu dữ liệu an toàn
        setDashboardData(res as DashboardStats);
      } catch (error) {
        message.error('Lỗi khi tải dữ liệu tổng quan!');
        console.error(error);
      } finally {
        setLoading(false); 
      }
    };

    fetchData();
  }, []); 

  // XÓA ĐOẠN userColumns VÀ feedbackColumns Ở ĐÂY VÌ ĐÃ IMPORT TỪ FILE columns.tsx RỒI

  return (
    <Spin spinning={loading} tip="Đang tải dữ liệu...">
      <div>
        <Title level={3} style={{ marginTop: 0, marginBottom: 24 }}>Tổng quan hệ thống</Title>

        {/* --- PHẦN 1: 4 THẺ THỐNG KÊ --- */}
        <Row gutter={[16, 16]}>
          <Col xs={24} sm={12} lg={6}>
            <Card variant="borderless" style={{ borderRadius: 12, boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
              <Statistic title="Người Dùng Mới (Tháng này)" value={dashboardData.kpi.totalUsers} prefix={<UserOutlined style={{ color: '#3b82f6' }} />} />
              <div style={{ color: '#10b981', fontSize: 12, marginTop: 8 }}><ArrowUpOutlined /> Cập nhật liên tục</div>
            </Card>
          </Col>
          <Col xs={24} sm={12} lg={6}>
            <Card variant="borderless" style={{ borderRadius: 12, boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
              <Statistic title="Giao Dịch Mới (Tháng này)" value={dashboardData.kpi.totalTransactions} prefix={<TransactionOutlined style={{ color: '#8b5cf6' }} />} />
              <div style={{ color: '#10b981', fontSize: 12, marginTop: 8 }}><ArrowUpOutlined /> Cập nhật liên tục</div>
            </Card>
          </Col>
          <Col xs={24} sm={12} lg={6}>
            <Card variant="borderless" style={{ borderRadius: 12, boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
              <Statistic title="Dòng Tiền (Tháng này)" value={dashboardData.kpi.totalMoneyFlow} prefix={<WalletOutlined style={{ color: '#f59e0b' }} />} suffix="₫" />
              <div style={{ color: '#6b7280', fontSize: 12, marginTop: 8 }}>Tổng thu/chi được ghi chép</div>
            </Card>
          </Col>
          <Col xs={24} sm={12} lg={6}>
            <Card variant="borderless" style={{ borderRadius: 12, boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
              <Statistic title="Phản Hồi Chờ Xử Lý" value={dashboardData.kpi.pendingFeedbacks} valueStyle={{ color: '#ef4444' }} prefix={<AlertOutlined />} />
              <div style={{ color: '#ef4444', fontSize: 12, marginTop: 8 }}>Cần Admin kiểm tra ngay!</div>
            </Card>
          </Col>
        </Row>

        {/* --- PHẦN 2: BIỂU ĐỒ --- */}
        <Row gutter={[16, 16]} style={{ marginTop: 24 }}>
          <Col xs={24} lg={16}>
            <Card title="Tăng trưởng người dùng (7 ngày qua)" variant="borderless" style={{ borderRadius: 12, boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
              <div style={{ height: 300 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={dashboardData.charts.userGrowth}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="users" stroke="#1677ff" strokeWidth={3} activeDot={{ r: 8 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </Card>
          </Col>

          <Col xs={24} lg={8}>
            <Card title="Tỷ lệ Thu / Chi trong tháng" variant="borderless" style={{ borderRadius: 12, boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
              <div style={{ height: 300 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={dashboardData.charts.transactionRatio.filter(item => item.value > 0)}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {dashboardData.charts.transactionRatio
                        .filter(item => item.value > 0)
                        .map((entry, index) => {
                          const color = entry.name === 'Khoản Thu' ? '#10b981' : '#ef4444';
                          return <Cell key={`cell-${index}`} fill={color} />;
                        })}
                    </Pie>
                    <Tooltip formatter={(value: any) => `${Number(value).toLocaleString('vi-VN')} đ`}  />
                    <Legend verticalAlign="bottom" height={36}/>
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </Card>
          </Col>
        </Row>

        {/* --- PHẦN 3: BẢNG DỮ LIỆU RÚT GỌN --- */}
        <Row gutter={[16, 16]} style={{ marginTop: 24 }}>
          <Col xs={24} lg={12}>
            <Card 
              title={<><TeamOutlined style={{ color: '#1677ff', marginRight: 8 }} />Người dùng mới nhất</>} 
              variant="borderless" 
              style={{ borderRadius: 12, boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}
            >
              {/* Vẫn tự động nhận userColumns import từ trên */}
              <Table columns={userColumns} dataSource={dashboardData.recentUsers} pagination={false} size="small" />
            </Card>
          </Col>
          
          <Col xs={24} lg={12}>
            <Card 
              title={<><BugOutlined style={{ color: '#ef4444', marginRight: 8 }} />Phản hồi mới nhất</>} 
              variant="borderless" 
              style={{ borderRadius: 12, boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}
            >
              {/* Vẫn tự động nhận feedbackColumns import từ trên */}
              <Table columns={feedbackColumns} dataSource={dashboardData.recentFeedbacks} pagination={false} size="small" />
            </Card>
          </Col>
        </Row>

      </div>
    </Spin>
  );
}