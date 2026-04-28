export type FeedbackStatus = 'pending' | 'in_progress' | 'resolved';
export type FeedbackType = 'bug' | 'feature';

export interface FeedbackUser {
  _id: string;
  fullName: string;
  email: string;
}

export interface Feedback {
  _id: string;
  userId: FeedbackUser;
  type: FeedbackType;
  title: string;
  description: string;
  status: FeedbackStatus;
  createdAt: string;
}