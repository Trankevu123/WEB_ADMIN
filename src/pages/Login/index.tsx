import { useState } from 'react'; // 👇 Thêm useState
import { Card, Form, Input, Button, Typography, message } from 'antd';
import { UserOutlined, LockOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';

// Import file logo và CSS Module
import logoApp from '../../assets/logo.png'; 
import styles from './Login.module.css';

// 👇 Import file API vừa tạo
import { adminApi } from '../../services/admin.api';

const { Title, Paragraph } = Typography;

export default function Login() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false); // 👇 Khai báo state loading

  const onFinish = async (values: any) => {
    setLoading(true); // Bật trạng thái xoay xoay khi bắt đầu gửi request
    
    try {
      // Gọi API siêu ngắn gọn thông qua file service
      const data = await adminApi.login({
        email: values.email,
        password: values.password,
      });

      // Thành công: Lưu token THẬT và thông tin Admin vào localStorage
      localStorage.setItem('adminToken', data.token);
      localStorage.setItem('adminInfo', JSON.stringify(data.admin));

      message.success('Đăng nhập hệ thống thành công!');
      navigate('/dashboard'); 

    } catch (error: any) {
      console.error('Lỗi kết nối:', error);
      // Xử lý lỗi do backend trả về (đã được file http.ts gom lại thành error.message)
      message.error(error.message || 'Không thể kết nối đến máy chủ!');
    } finally {
      setLoading(false); // Tắt trạng thái xoay xoay dù thành công hay thất bại
    }
  };

  return (
    <div className={styles.container}>
      
      {/* 🟢 PHẦN BÊN TRÁI: FORM ĐĂNG NHẬP */}
      <div className={styles.leftPanel}>
        <Card className={styles.loginCard}>
          <div className={styles.header}>
            <Title level={3} className={styles.headerTitle}>Manage Money</Title>
            <p className={styles.headerSubtitle}>Hệ thống quản trị (Admin Panel)</p>
          </div>

          <Form name="login" onFinish={onFinish} layout="vertical" size="large">
            <Form.Item 
              name="email" 
              rules={[
                { required: true, message: 'Vui lòng nhập email!' }, 
                { type: 'email', message: 'Email không đúng định dạng!' }
              ]}
            >
              <Input prefix={<UserOutlined style={{ color: '#94a3b8' }} />} placeholder="Email quản trị viên" className={styles.inputField} />
            </Form.Item>

            <Form.Item 
              name="password" 
              rules={[{ required: true, message: 'Vui lòng nhập mật khẩu!' }]}
            >
              <Input.Password prefix={<LockOutlined style={{ color: '#94a3b8' }} />} placeholder="Mật khẩu" className={styles.inputField} />
            </Form.Item>

            <Form.Item style={{ marginTop: 32, marginBottom: 0 }}>
              {/* 👇 Thêm thuộc tính loading={loading} vào đây */}
              <Button type="primary" htmlType="submit" block className={styles.submitButton} loading={loading}>
                Đăng nhập hệ thống
              </Button>
            </Form.Item>
          </Form>
        </Card>
      </div>

      {/* ⚪ PHẦN BÊN PHẢI: LOGO & TRANG TRÍ */}
      <div className={styles.rightPanel}>
        <img src={logoApp} alt="Manage Money Logo" className={styles.logo} />
        <Title level={2} className={styles.welcomeTitle}>
          Quản lý tài chính thông minh
        </Title>
        <Paragraph className={styles.welcomeDesc}>
          Kiểm soát giao dịch, quản lý người dùng và theo dõi hệ thống một cách toàn diện.
        </Paragraph>
      </div>

    </div>
  );
}