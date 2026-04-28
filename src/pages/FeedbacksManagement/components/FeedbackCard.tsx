import { Draggable } from '@hello-pangea/dnd';
import { Card, Tag, Typography, Space, Avatar } from 'antd';
import { BugOutlined, BulbOutlined, UserOutlined } from '@ant-design/icons';
import type { Feedback } from '../../../types/feedback.types';

const { Text } = Typography;

interface Props {
  feedback: Feedback;
  index: number;
}

export default function FeedbackCard({ feedback, index }: Props) {
  const isBug = feedback.type === 'bug';

  return (
    <Draggable draggableId={feedback._id} index={index}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          style={{
            ...provided.draggableProps.style,
            marginBottom: 12,
            opacity: snapshot.isDragging ? 0.8 : 1, // Làm mờ nhẹ khi đang kéo
          }}
        >
          <Card 
            size="small" 
            hoverable 
            style={{ 
              boxShadow: snapshot.isDragging ? '0 5px 15px rgba(0,0,0,0.15)' : 'none',
              borderLeft: `4px solid ${isBug ? '#ff4d4f' : '#52c41a'}`
            }}
          >
            <Space direction="vertical" style={{ width: '100%' }}>
              {/* Đã thay Space bằng div flex để hết lỗi justifyContent */}
              <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
                <Tag color={isBug ? 'error' : 'success'} icon={isBug ? <BugOutlined /> : <BulbOutlined />}>
                  {isBug ? 'Lỗi' : 'Đề xuất'}
                </Tag>
                <Text type="secondary" style={{ fontSize: 12 }}>
                  {new Date(feedback.createdAt).toLocaleDateString('vi-VN')}
                </Text>
              </div>

              <Text strong>{feedback.title}</Text>
              <Text type="secondary" ellipsis={{ tooltip: feedback.description }}>
                {feedback.description}
              </Text>

              <Space style={{ marginTop: 8 }}>
                <Avatar size="small" icon={<UserOutlined />} />
                <Text type="secondary" style={{ fontSize: 12 }}>
                  {feedback.userId?.fullName || 'Người dùng ẩn danh'}
                </Text>
              </Space>
            </Space>
          </Card>
        </div>
      )}
    </Draggable>
  );
}