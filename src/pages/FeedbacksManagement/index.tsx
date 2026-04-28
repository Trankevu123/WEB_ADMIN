import  { useState, useEffect } from 'react';
import { Typography, message, Spin, Radio } from 'antd'; // 👈 Import thêm Radio
import { DragDropContext } from '@hello-pangea/dnd';
import type { DropResult } from '@hello-pangea/dnd'; 
import { feedbackApi } from '../../services/feedback.api';
import type { Feedback, FeedbackStatus } from '../../types/feedback.types'; 
import KanbanColumn from './components/KanbanColumn';
import { BugOutlined, BulbOutlined, AppstoreOutlined } from '@ant-design/icons';

const { Title } = Typography;

type ColumnsState = Record<FeedbackStatus, Feedback[]>;

export default function FeedbacksManagement() {
  const [loading, setLoading] = useState(true);
  // 👇 State để nhớ xem User đang chọn xem Tất cả, hay chỉ Bug, hay chỉ Feature
  const [filterType, setFilterType] = useState<'all' | 'bug' | 'feature'>('all'); 
  
  const [columns, setColumns] = useState<ColumnsState>({
    pending: [],
    in_progress: [],
    resolved: [],
  });

  const fetchFeedbacks = async () => {
    try {
      setLoading(true);
      const res = await feedbackApi.getAll();
      const allFeedbacks = res.data || [];

      const newColumns: ColumnsState = { pending: [], in_progress: [], resolved: [] };
      allFeedbacks.forEach((fb: Feedback) => {
        if (newColumns[fb.status]) {
          newColumns[fb.status].push(fb);
        }
      });
      setColumns(newColumns);
    } catch (error) {
      message.error('Lỗi khi tải danh sách phản hồi');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFeedbacks();
  }, []);

  const onDragEnd = async (result: DropResult) => {
    const { source, destination, draggableId } = result;

    if (!destination) return;

    const sourceCol = source.droppableId as FeedbackStatus;
    const destCol = destination.droppableId as FeedbackStatus;

    if (sourceCol === destCol && source.index === destination.index) return;

    const sourceItems = Array.from(columns[sourceCol]);
    const destItems = Array.from(columns[destCol]);
    
    const [movedItem] = sourceItems.splice(source.index, 1);
    movedItem.status = destCol;

    if (sourceCol === destCol) {
      sourceItems.splice(destination.index, 0, movedItem);
      setColumns({ ...columns, [sourceCol]: sourceItems });
    } else {
      destItems.splice(destination.index, 0, movedItem);
      setColumns({ ...columns, [sourceCol]: sourceItems, [destCol]: destItems });
    }

    if (sourceCol !== destCol) {
      try {
        await feedbackApi.updateStatus(draggableId, destCol);
        message.success('Đã cập nhật trạng thái');
      } catch (error) {
        message.error('Cập nhật thất bại, đang hoàn tác...');
        fetchFeedbacks(); 
      }
    }
  };

  // 👇 Hàm này sẽ lọc thẻ trước khi đẩy vào cột dựa theo lựa chọn trên Radio
  const filterData = (data: Feedback[]) => 
    data.filter(item => filterType === 'all' || item.type === filterType);

  if (loading) return <Spin size="large" style={{ display: 'block', margin: '100px auto' }} />;

  return (
    <div style={{ padding: 24, height: '100%' }}>
      {/* HEADER CÓ CHỨA BỘ LỌC */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <Title level={3} style={{ margin: 0 }}>Trang Phản hồi & Báo lỗi</Title>
        
        <Radio.Group 
          value={filterType} 
          onChange={(e) => setFilterType(e.target.value)}
          buttonStyle="solid"
        >
          <Radio.Button value="all">
            <AppstoreOutlined style={{ marginRight: 6 }} />
            Tất cả
          </Radio.Button>
          <Radio.Button value="bug">
            <BugOutlined style={{ marginRight: 6 }} />
            Báo lỗi
          </Radio.Button>
          <Radio.Button value="feature">
            <BulbOutlined style={{ marginRight: 6 }} />
            Đề xuất
          </Radio.Button>
        </Radio.Group>
      </div>
      
      <DragDropContext onDragEnd={onDragEnd}>
        <div style={{ display: 'flex', gap: 24, overflowX: 'auto', paddingBottom: 16 }}>
          {/* BỌC DATA QUA HÀM LỌC */}
          <KanbanColumn 
            title="Chờ xử lý" 
            status="pending" 
            color="red" 
            feedbacks={filterData(columns.pending)} 
          />
          <KanbanColumn 
            title="Đang xử lý" 
            status="in_progress" 
            color="blue" 
            feedbacks={filterData(columns.in_progress)} 
          />
          <KanbanColumn 
            title="Đã giải quyết" 
            status="resolved" 
            color="green" 
            feedbacks={filterData(columns.resolved)} 
          />
        </div>
      </DragDropContext>
    </div>
  );
}