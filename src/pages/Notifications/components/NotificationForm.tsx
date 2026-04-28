import { Form, Input, Button, Card } from 'antd';
import { SendOutlined } from '@ant-design/icons';

interface Props {
  onSend: (values: { title: string; body: string }) => void;
  loading: boolean;
}

export default function NotificationForm({ onSend, loading }: Props) {
  const [form] = Form.useForm();

  const handleFinish = (values: { title: string; body: string }) => {
    onSend(values);
    form.resetFields(); // Gửi xong thì tự động xóa trắng form
  };

  return (
    <Card title="Soạn Thông Báo Mới" variant="borderless" style={{ borderRadius: 12, height: '100%' }}>
      <Form form={form} layout="vertical" onFinish={handleFinish}>
        <Form.Item 
          name="title" 
          label="Tiêu đề thông báo" 
          rules={[{ required: true, message: 'Vui lòng nhập tiêu đề!' }]}
        >
          <Input placeholder="VD: Khuyến mãi khủng ngày 8/3..." size="large" />
        </Form.Item>

        <Form.Item 
          name="body" 
          label="Nội dung" 
          rules={[{ required: true, message: 'Vui lòng nhập nội dung!' }]}
        >
          <Input.TextArea 
            rows={4} 
            placeholder="VD: Nhập mã hội viên để được giảm 50%..." 
            size="large"
          />
        </Form.Item>

        <Button 
          type="primary" 
          htmlType="submit" 
          icon={<SendOutlined />} 
          size="large" 
          loading={loading}
          block
        >
          Bắn Thông Báo Khắp Hệ Thống
        </Button>
      </Form>
    </Card>
  );
}