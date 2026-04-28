import { useState, useEffect } from 'react';
import { Row, Col, Typography, message } from 'antd';
import NotificationForm from './components/NotificationForm';
import NotificationHistory from './components/NotificationHistory';
import { notificationApi } from '../../services/notification.api';
import type { NotificationItem } from '../../types/notification.types';

const { Title } = Typography;

export default function Notifications() {
  const [history, setHistory] = useState<NotificationItem[]>([]);
  const [loadingHistory, setLoadingHistory] = useState(false);
  const [isSending, setIsSending] = useState(false);

  // Hàm tải danh sách lịch sử
  const fetchHistory = async () => {
    try {
      setLoadingHistory(true);
      const res = await notificationApi.getHistory();
      setHistory(res as NotificationItem[]);
    } catch (error: any) {
      message.error(error.message || 'Lỗi tải lịch sử!');
    } finally {
      setLoadingHistory(false);
    }
  };

  // Mặc định tải lịch sử khi vào trang
  useEffect(() => {
    fetchHistory();
  }, []);

  // Hàm xử lý khi Form báo "Gửi"
  const handleSendNotification = async (values: { title: string; body: string }) => {
    try {
      setIsSending(true);
      await notificationApi.sendGlobal(values);
      message.success('Bắn thông báo thành công! 🎉');
      // Bắn xong thì load lại cái bảng bên cạnh
      fetchHistory();
    } catch (error: any) {
      message.error(error.message || 'Gửi thất bại!');
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <Title level={3} style={{ margin: 0 }}>Quản lý Thông báo (Push Notification)</Title>
      </div>

      <Row gutter={[24, 24]}>
        {/* CỘT TRÁI: FORM GỬI THÔNG BÁO (Chiếm 8 phần) */}
        <Col xs={24} lg={8}>
          <NotificationForm onSend={handleSendNotification} loading={isSending} />
        </Col>

        {/* CỘT PHẢI: BẢNG LỊCH SỬ (Chiếm 16 phần) */}
        <Col xs={24} lg={16}>
          <NotificationHistory data={history} loading={loadingHistory} />
        </Col>
      </Row>
    </div>
  );
}