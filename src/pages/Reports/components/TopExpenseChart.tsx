import { Card } from 'antd';
import { BarChart, Bar, Rectangle, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import type { TopExpense } from '../../../types/report.types';

// Định nghĩa Props nhận vào
interface TopExpenseChartProps {
  data: TopExpense[];
}

export default function TopExpenseChart({ data }: TopExpenseChartProps) {
  return (
    <Card title="Top 5 Danh Mục Chi Tiêu" variant="borderless" style={{ borderRadius: 12 }}>
      <div style={{ height: 350 }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" horizontal={false} />
            <XAxis type="number" hide />
            <YAxis dataKey="category" type="category" width={100} />
            <Tooltip formatter={(value: any) => `${Number(value).toLocaleString('vi-VN')} đ`} />
            
            {/* Dải màu cam nhạt dần dùng Rectangle */}
            <Bar 
              dataKey="amount" 
              barSize={30}
              shape={(props: any) => {
                const COLORS = ['#ea580c', '#f97316', '#fb923c', '#fdba74', '#fed7aa'];
                const fillColor = COLORS[props.index % COLORS.length];
                return <Rectangle {...props} fill={fillColor} radius={[0, 4, 4, 0]} />;
              }}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}