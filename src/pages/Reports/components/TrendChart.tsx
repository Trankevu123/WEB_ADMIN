import { Card } from 'antd';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import dayjs from 'dayjs';
import type { DailyTrend } from '../../../types/report.types';

// Định nghĩa Props nhận vào
interface TrendChartProps {
  data: DailyTrend[];
}

export default function TrendChart({ data }: TrendChartProps) {
  return (
    <Card title="Xu hướng Dòng Tiền (Theo ngày)" variant="borderless" style={{ borderRadius: 12 }}>
      <div style={{ height: 350 }}>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis 
              dataKey="date" 
              tickFormatter={(str) => dayjs(str).format('DD/MM')} 
              padding={{ left: 20, right: 30 }} 
              tick={{ fontSize: 12 }} 
            />
            <YAxis
              width={80} 
              tickFormatter={(value) => {
                if (value >= 1000000) return `${value / 1000000} Tr`;
                if (value >= 1000) return `${value / 1000} K`;
                return value;
              }}
            />
            <Tooltip formatter={(value: any) => `${Number(value).toLocaleString('vi-VN')} đ`} />
            <Legend verticalAlign="top" height={36}/>
            <Line type="monotone" name="Tổng Thu" dataKey="income" stroke="#10b981" strokeWidth={3} activeDot={{ r: 8 }} />
            <Line type="monotone" name="Tổng Chi" dataKey="expense" stroke="#ef4444" strokeWidth={3} activeDot={{ r: 8 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}