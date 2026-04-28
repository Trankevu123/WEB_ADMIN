import { post,get,patch } from './http';

export const adminApi = {
  // Gọi hàm post, API không cần token nên needAuth = false (hoặc bỏ trống vì mặc định là false)
  login: (data: any) => post<any>('/admin/login', data),
  
  getDashboardStats: () => get<any>('/admin/dashboard', {}, true),

  getUsers: (params: { page: number; limit: number; search?: string; status?: string }) => {
    // Tự động biến object thành chuỗi query (VD: ?page=1&limit=10&status=active)
    const query = new URLSearchParams(params as any).toString();
    return get<any>(`/admin/users?${query}`, {}, true);
  },

  // 👇 2. API Khóa / Mở khóa User (Dùng PATCH, body rỗng {}, needAuth = true)
  toggleUserStatus: (userId: string) => patch<any>(`/admin/users/${userId}/status`, {}, {}, true),

  getReportsData: async (params?: { startDate?: string; endDate?: string; year?: number }) => {
    // 👇 THÊM ĐOẠN NÀY: Dọn dẹp params, chỉ lấy những giá trị có thật
    const cleanParams: Record<string, string> = {};
    if (params?.startDate) cleanParams.startDate = params.startDate;
    if (params?.endDate) cleanParams.endDate = params.endDate;
    if (params?.year) cleanParams.year = params.year.toString(); // 👈 Thêm dòng này

    // Truyền params đã dọn sạch vào URL
    const query = new URLSearchParams(cleanParams).toString();
    return get(`/admin/reports?${query}`, {}, true);
  },
  
};