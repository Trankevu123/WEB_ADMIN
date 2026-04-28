// src/pages/Dashboard/columns.tsx
import { Tag } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import type { RecentUser, RecentFeedback } from '../../types/dashboard.types';
export const userColumns: ColumnsType<RecentUser> = [
  { title: 'Tên', dataIndex: 'name', key: 'name' },
  { title: 'Email', dataIndex: 'email', key: 'email' },
  { title: 'Ngày đăng ký', dataIndex: 'date', key: 'date' },
];

export const feedbackColumns: ColumnsType<RecentFeedback> = [
  { title: 'Người gửi', dataIndex: 'user', key: 'user' },
  { 
    title: 'Phân loại', 
    dataIndex: 'type', 
    key: 'type',
    render: (val: string) => {
      const isBug = val?.toLowerCase() === 'bug'; 
      return <Tag color={isBug ? 'red' : 'blue'}>{isBug ? 'Báo Lỗi' : 'Góp ý'}</Tag>;
    }
  },
  { title: 'Tiêu đề', dataIndex: 'issue', key: 'issue' }, 
  { 
    title: 'Trạng thái', 
    dataIndex: 'status', 
    key: 'status',
    render: (status: string) => {
      const config: Record<string, { color: string, text: string }> = {
        pending: { color: 'error', text: 'Chưa xử lý' },
        in_progress: { color: 'warning', text: 'Đang kiểm tra' },
        resolved: { color: 'success', text: 'Đã xử lý' }
      };
      const current = config[status] || { color: 'default', text: status };
      return <Tag color={current.color}>{current.text}</Tag>;
    }
  },
];