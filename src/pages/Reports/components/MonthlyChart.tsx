import { Card, DatePicker } from 'antd'; // 👈 Thêm DatePicker
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import dayjs from 'dayjs'; // 👈 Thêm dayjs
import type { MonthlyTrend } from '../../../types/report.types';

// Thêm Props để nhận Năm và Hàm xử lý khi đổi Năm
interface MonthlyChartProps {
  data: MonthlyTrend[];
  selectedYear: number;
  onYearChange: (date: any) => void;
}

export default function MonthlyChart({ data, selectedYear, onYearChange }: MonthlyChartProps) {
  return (
    <Card 
      title={`So sánh Tổng Thu / Chi (Năm ${selectedYear})`} // Tiêu đề đổi theo năm luôn cho xịn
      variant="borderless" 
      style={{ borderRadius: 12 }}
      // 👇 Gắn thanh điều hướng năm vào góc phải của thẻ Card
      extra={
        <DatePicker 
          picker="year" 
          value={dayjs().year(selectedYear)} 
          onChange={onYearChange} 
          allowClear={false} 
          style={{ width: 100 }}
        />
      }
    >
      <div style={{ height: 400 }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="month" tick={{ fontSize: 13 }} />
            <YAxis
              width={80}
              tickFormatter={(value) => {
                if (value >= 1000000) return `${value / 1000000} Tr`;
                if (value >= 1000) return `${value / 1000} K`;
                return value;
              }}
            />
            <Tooltip formatter={(value: any) => `${Number(value).toLocaleString('vi-VN')} đ`} />
            <Legend verticalAlign="top" height={36} />
            
            <Bar name="Tổng Thu" dataKey="income" fill="#10b981" radius={[4, 4, 0, 0]} barSize={20} />
            <Bar name="Tổng Chi" dataKey="expense" fill="#ef4444" radius={[4, 4, 0, 0]} barSize={20} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}