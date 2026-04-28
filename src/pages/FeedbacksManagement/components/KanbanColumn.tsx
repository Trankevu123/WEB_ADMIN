import { Droppable } from '@hello-pangea/dnd';
import { Card, Badge } from 'antd';
import FeedbackCard from './FeedbackCard';
import type { Feedback, FeedbackStatus } from '../../../types/feedback.types';

interface Props {
  title: string;
  status: FeedbackStatus;
  feedbacks: Feedback[];
  color: string;
}

export default function KanbanColumn({ title, status, feedbacks, color }: Props) {
  return (
    <Card 
      title={
        <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Badge color={color} />
          {title} ({feedbacks.length})
        </span>
      }
      style={{ 
        flex: 1, 
        backgroundColor: '#f5f5f5', 
        minWidth: 300,
        // Khóa chặt chiều cao của cái cột (Card) để nó không bị giãn dài vô tận
        height: 'calc(100vh - 150px)', 
        display: 'flex',
        flexDirection: 'column'
      }}
      bodyStyle={{ 
        padding: '12px 12px 0 12px',
        flex: 1, // Ép phần body chiếm hết khoảng trống còn lại
        overflow: 'hidden' // Giấu phần bị tràn của Card đi, nhường cho Droppable cuộn
      }}
    >
      <Droppable droppableId={status}>
        {(provided, snapshot) => (
          <div
            ref={provided.innerRef}
            {...provided.droppableProps}
            style={{
              minHeight: 150,
              // 👇 3 dòng thần thánh tạo thanh cuộn mượt mà
              maxHeight: 'calc(100vh - 220px)', 
              overflowY: 'auto',                
              overflowX: 'hidden',              
              
              backgroundColor: snapshot.isDraggingOver ? '#e6f7ff' : 'transparent',
              transition: 'background-color 0.2s ease',
              borderRadius: 8,
              paddingBottom: 16,
            }}
          >
            {feedbacks.map((item, index) => (
              <FeedbackCard key={item._id} feedback={item} index={index} />
            ))}
            {provided.placeholder}
          </div>
        )}
      </Droppable>
    </Card>
  );
}