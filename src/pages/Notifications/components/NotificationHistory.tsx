import { Table, Tag, Card } from 'antd';
import dayjs from 'dayjs';
import type { NotificationItem } from '../../../types/notification.types'; // Chỉnh đường dẫn nếu cần

interface Props {
  data: NotificationItem[];
  loading: boolean;
}

export default function NotificationHistory({ data, loading }: Props) {
  const columns = [
    {
      title: 'Thời gian gửi',
      dataIndex: 'createdAt',
      key: 'createdAt',
      width: 180,
      render: (text: string) => dayjs(text).format('DD/MM/YYYY HH:mm:ss'),
    },
    {
      title: 'Tiêu đề',
      dataIndex: 'title',
      key: 'title',
      width: 200,
      render: (text: string) => <strong>{text}</strong>,
    },
    {
      title: 'Nội dung',
      dataIndex: 'body',
      key: 'body',
    },
    {
      title: 'Trạng thái',
      dataIndex: 'status',
      key: 'status',
      width: 120,
      render: (status: string) => (
        <Tag color={status === 'success' ? 'success' : 'error'}>
          {status === 'success' ? 'THÀNH CÔNG' : 'LỖI'}
        </Tag>
      ),
    },
  ];

  return (
    <Card title="Lịch Sử Gửi Thông Báo" variant="borderless" style={{ borderRadius: 12 }}>
      <Table 
        dataSource={data} 
        columns={columns} 
        rowKey="_id" 
        loading={loading} 
        pagination={{ pageSize: 5 }} 
      />
    </Card>
  );
}