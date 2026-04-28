export interface NotificationItem {
  _id: string;
  title: string;
  body: string;
  topic: string;
  status: 'success' | 'failed';
  createdAt: string;
}