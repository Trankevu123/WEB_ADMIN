import { useState, useEffect } from 'react';
import { 
  Typography, Card, Table, Tag, Button, Input, Select, 
  Space, message, Popconfirm 
} from 'antd';
import { 
  SearchOutlined, 
  LockOutlined, 
  UnlockOutlined 
} from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';

import { adminApi } from '../../services/admin.api';

const { Title } = Typography;
const { Search } = Input;

// Định nghĩa Type dữ liệu cho 1 User
interface UserRecord {
  _id: string;
  fullName: string;
  email: string;
  isActive: boolean;
  createdAt: string;
}

export default function UsersManagement() {
  const [users, setUsers] = useState<UserRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [total, setTotal] = useState(0);

  // State quản lý các tham số tìm kiếm & phân trang
  const [queryParams, setQueryParams] = useState({
    page: 1,
    limit: 10,
    search: '',
    status: 'all', // 'all' | 'active' | 'banned'
  });

  // 👇 Hàm gọi API lấy danh sách
  const fetchUsers = async () => {
    try {
      setLoading(true);
      const res = await adminApi.getUsers(queryParams);
      setUsers(res.users);
      setTotal(res.total);
    } catch (error: any) {
      message.error(error.message || 'Lỗi khi tải danh sách người dùng!');
    } finally {
      setLoading(false);
    }
  };

  // Gọi lại API mỗi khi queryParams (page, limit, search, status) thay đổi
  useEffect(() => {
    fetchUsers();
  }, [queryParams]);

  // 👇 Hàm xử lý Khóa / Mở khóa
  const handleToggleStatus = async (userId: string) => {
    try {
      setLoading(true);
      const res = await adminApi.toggleUserStatus(userId);
      message.success(res.message);
      // Gọi lại danh sách để cập nhật giao diện mới nhất
      fetchUsers();
    } catch (error: any) {
      message.error(error.message || 'Lỗi khi thay đổi trạng thái!');
      setLoading(false);
    }
  };

  // 👇 Cấu hình các cột của Bảng
  const columns: ColumnsType<UserRecord> = [
    { 
      title: 'Họ và Tên', 
      dataIndex: 'fullName', 
      key: 'fullName',
      render: (text: string) => <b>{text}</b>
    },
    { 
      title: 'Email', 
      dataIndex: 'email', 
      key: 'email' 
    },
    { 
      title: 'Ngày tham gia', 
      dataIndex: 'createdAt', 
      key: 'createdAt',
      render: (date: string) => new Date(date).toLocaleDateString('vi-VN')
    },
    { 
      title: 'Trạng thái', 
      dataIndex: 'isActive', 
      key: 'isActive',
      render: (isActive: boolean) => (
        <Tag color={isActive ? 'success' : 'error'}>
          {isActive ? 'Đang hoạt động' : 'Bị khóa'}
        </Tag>
      )
    },
    { 
      title: 'Thao tác', 
      key: 'action',
      render: (_, record) => {
        const isBanned = !record.isActive;
        return (
          // Thêm Popconfirm để hỏi "Bạn có chắc chắn muốn khóa?" cho an toàn
          <Popconfirm
            title={isBanned ? "Mở khóa tài khoản này?" : "Khóa tài khoản này?"}
            description={isBanned ? "Người dùng sẽ có thể đăng nhập lại." : "Người dùng sẽ bị văng khỏi ứng dụng."}
            onConfirm={() => handleToggleStatus(record._id)}
            okText="Đồng ý"
            cancelText="Hủy"
            okButtonProps={{ danger: !isBanned }}
          >
            <Button 
              type={isBanned ? "primary" : "default"} 
              danger={!isBanned}
              icon={isBanned ? <UnlockOutlined /> : <LockOutlined />}
              size="small"
            >
              {isBanned ? 'Mở Khóa' : 'Khóa'}
            </Button>
          </Popconfirm>
        );
      }
    },
  ];

  return (
    <div>
      <Title level={3} style={{ marginTop: 0, marginBottom: 24 }}>Quản lý Người Dùng</Title>

      <Card variant="borderless" style={{ borderRadius: 12, boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
        
        {/* --- KHU VỰC TÌM KIẾM VÀ LỌC --- */}
        <Space style={{ marginBottom: 16 }} wrap>
          <Search
            placeholder="Tìm theo tên hoặc email..."
            allowClear
            enterButton={<SearchOutlined />}
            size="middle"
            onSearch={(value) => setQueryParams({ ...queryParams, search: value, page: 1 })}
            style={{ width: 300 }}
          />
          <Select
            defaultValue="all"
            style={{ width: 150 }}
            onChange={(value) => setQueryParams({ ...queryParams, status: value, page: 1 })}
            options={[
              { value: 'all', label: 'Tất cả trạng thái' },
              { value: 'active', label: 'Đang hoạt động' },
              { value: 'banned', label: 'Bị khóa' },
            ]}
          />
        </Space>

        {/* --- KHU VỰC BẢNG DỮ LIỆU --- */}
        <Table
          columns={columns}
          dataSource={users}
          rowKey="_id" // Báo cho AntD biết '_id' là khóa chính
          loading={loading}
          pagination={{
            current: queryParams.page,
            pageSize: queryParams.limit,
            total: total,
            showSizeChanger: true, // Cho phép chọn hiển thị 10, 20, 50 dòng/trang
            onChange: (page, limit) => setQueryParams({ ...queryParams, page, limit })
          }}
        />

      </Card>
    </div>
  );
}