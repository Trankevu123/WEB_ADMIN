import { get, put } from './http';
import type { Feedback, FeedbackStatus } from '../types/feedback.types';
export const feedbackApi = {
  // Lấy toàn bộ danh sách feedback (truyền true để gắn Token Admin)
  getAll: () => 
    get<{ message: string; data: Feedback[] }>('/feedback', {}, true),

  // Cập nhật trạng thái khi kéo thả (truyền true để gắn Token Admin)
  updateStatus: (id: string, status: FeedbackStatus) =>
    put<{ message: string; data: Feedback }>(
      `/feedback/${id}/status`, 
      { status }, 
      {}, 
      true
    ),
};