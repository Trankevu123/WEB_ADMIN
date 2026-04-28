import { get, post } from './http'; // Import file http có sẵn của bạn

export const notificationApi = {
  // Lấy lịch sử
  getHistory: async () => {
    return get('/notifications/history');
  },
  // Bắn thông báo
  sendGlobal: async (data: { title: string; body: string }) => {
    return post('/notifications/send', data);
  }
};