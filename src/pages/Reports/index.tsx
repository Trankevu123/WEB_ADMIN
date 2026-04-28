import { useState, useEffect } from 'react';
import { Typography, Card, Row, Col, Statistic, DatePicker, Space, Spin, Button, message } from 'antd';
import { DownloadOutlined, DollarOutlined, SwapOutlined } from '@ant-design/icons';
import dayjs from 'dayjs';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';

import { adminApi } from '../../services/admin.api';
import type { ReportData } from '../../types/report.types'; 

// 👇 Import 3 Component biểu đồ
import TrendChart from './components/TrendChart';
import TopExpenseChart from './components/TopExpenseChart';
import MonthlyChart from './components/MonthlyChart';

const { Title } = Typography;
const { RangePicker } = DatePicker;


export default function Reports() {
  const [loading, setLoading] = useState(false);
  
  const [data, setData] = useState<ReportData>({
    overview: { totalNewUsers: 0, totalTransactions: 0, totalIncome: 0, totalExpense: 0, netRevenue: 0 },
    charts: { dailyTrend: [], topExpenses: [], monthlyTrend: [] }
  });

  const [dateRange, setDateRange] = useState<[dayjs.Dayjs, dayjs.Dayjs] | null>([
    dayjs().subtract(30, 'd'),
    dayjs()
  ]);

  // 👇 1. KHAI BÁO BIẾN selectedYear Ở ĐÂY
  const [selectedYear, setSelectedYear] = useState<number>(dayjs().year());

  // 👇 2. SỬA HÀM NÀY: Nhận thêm biến year để gửi xuống Backend
  const fetchReportData = async (startDate?: string, endDate?: string, year?: number) => {
    try {
      setLoading(true);
      const res = await adminApi.getReportsData({ startDate, endDate, year });
      setData(res as ReportData); 
    } catch (error: any) {
      message.error(error.message || 'Lỗi khi tải dữ liệu báo cáo!');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReportData(undefined, undefined, selectedYear);
  }, []);

  const handleDateChange = (dates: any, dateStrings: [string, string]) => {
    if (dates) {
      setDateRange(dates);
      fetchReportData(dateStrings[0], dateStrings[1], selectedYear);
    } else {
      setDateRange([dayjs().subtract(30, 'd'), dayjs()]);
      fetchReportData(undefined, undefined, selectedYear);
    }
  };

  // 👇 3. THÊM HÀM NÀY: Xử lý khi chọn Năm mới trên biểu đồ 12 tháng
  const handleYearChange = (date: any) => {
    if (date) {
      const year = date.year();
      setSelectedYear(year); 
      
      const [start, end] = dateRange || [null, null];
      fetchReportData(
        start ? start.format('YYYY-MM-DD') : undefined,
        end ? end.format('YYYY-MM-DD') : undefined,
        year 
      );
    }
  };

  // 👇 THAY THẾ TOÀN BỘ HÀM handleExportPDF CŨ BẰNG HÀM NÀY
  const handleExportPDF = () => {
    const reportContent = document.getElementById('report-content-to-pdf');
    if (!reportContent) return;

    const hideLoading = message.loading('Đang tạo file PDF, vui lòng đợi...', 0);

    // 1. Dặn thợ chụp ảnh: "Phải chụp toàn bộ chiều cao thực tế, dù có bị khuất!"
    html2canvas(reportContent, { 
      scale: 2, // Chụp độ phân giải cao cho nét
      useCORS: true,
      scrollY: -window.scrollY, // Khắc phục lỗi lệch khung nếu Admin đang cuộn chuột
      windowHeight: reportContent.scrollHeight // Bắt buộc lấy toàn bộ chiều cao của khối div
    }).then((canvas) => {
      const imgData = canvas.toDataURL('image/png');
      
      // 2. Chuyển sang giấy A4 dọc ('p' - portrait) để chứa được nhiều nội dung hơn từ trên xuống
      const pdf = new jsPDF('p', 'mm', 'a4');
      
      // Tính toán tỷ lệ
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();
      const imgHeight = (canvas.height * pdfWidth) / canvas.width;
      
      let heightLeft = imgHeight;
      let position = 0;
      
      // 3. Dán ảnh vào trang 1
      pdf.addImage(imgData, 'PNG', 0, position, pdfWidth, imgHeight);
      heightLeft -= pageHeight;
      
      // 4. Vòng lặp thần thánh: Nếu ảnh vẫn còn dư chiều cao, tự động thêm trang mới!
      while (heightLeft > 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 0, position, pdfWidth, imgHeight);
        heightLeft -= pageHeight;
      }
      
      // Xuất file
      const today = dayjs().format('DD-MM-YYYY');
      pdf.save(`Bao_Cao_Thong_Ke_${today}.pdf`);
      
      hideLoading();
      message.success('Xuất báo cáo PDF thành công!');
    }).catch((err) => {
      console.error(err);
      hideLoading();
      message.error('Có lỗi xảy ra khi tạo PDF!');
    });
  };

  return (
    <Spin spinning={loading} tip="Đang phân tích dữ liệu...">
      <div id="report-content-to-pdf" >
        {/* --- HEADER & BỘ LỌC --- */}
        <Row justify="space-between" align="middle" style={{ marginBottom: 24 }}>
          <Col>
            <Title level={3} style={{ margin: 0 }}>Báo cáo & Thống kê</Title>
          </Col>
          <Col>
            <Space>
              <RangePicker
                value={dateRange} 
                onChange={handleDateChange} 
                format="YYYY-MM-DD"
                placeholder={['Từ ngày', 'Đến ngày']}
                presets={[
                  { label: 'Hôm nay', value: [dayjs(), dayjs()] },
                  { label: '7 ngày qua', value: [dayjs().subtract(7, 'd'), dayjs()] },
                  { label: '30 ngày qua', value: [dayjs().subtract(30, 'd'), dayjs()] },
                  { label: 'Tháng này', value: [dayjs().startOf('month'), dayjs().endOf('month')] },
                ]}
              />
              <Button type="primary" icon={<DownloadOutlined />} onClick={handleExportPDF} data-html2canvas-ignore>
                Xuất PDF
              </Button>
            </Space>
          </Col>
        </Row>

        {/* --- DÃY THẺ TỔNG QUAN --- */}
        <Row gutter={[16, 16]}>
          <Col xs={12} lg={6}>
            <Card variant="borderless" style={{ borderRadius: 12, boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
              <Statistic title="Tổng Thu" value={data.overview.totalIncome} prefix={<DollarOutlined />} valueStyle={{ color: '#10b981' }} suffix="₫" />
            </Card>
          </Col>
          <Col xs={12} lg={6}>
            <Card variant="borderless" style={{ borderRadius: 12, boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
              <Statistic title="Tổng Chi" value={data.overview.totalExpense} prefix={<DollarOutlined />} valueStyle={{ color: '#ef4444' }} suffix="₫" />
            </Card>
          </Col>
          <Col xs={12} lg={6}>
            <Card variant="borderless" style={{ borderRadius: 12, backgroundColor: '#f0fdf4', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
              <Statistic title="Lợi Nhuận Ròng" value={data.overview.netRevenue} valueStyle={{ color: '#059669', fontWeight: 'bold' }} suffix="₫" />
            </Card>
          </Col>
          <Col xs={12} lg={6}>
            <Card variant="borderless" style={{ borderRadius: 12, boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
              <Statistic title="Giao Dịch / User Mới" value={data.overview.totalTransactions} suffix={`/ ${data.overview.totalNewUsers}`} prefix={<SwapOutlined />} />
            </Card>
          </Col>
        </Row>

        {/* --- KHU VỰC BIỂU ĐỒ (CỰC KỲ NGẮN GỌN) --- */}
        <Row gutter={[16, 16]} style={{ marginTop: 24 }}>
          <Col xs={24} lg={16}>
            <TrendChart data={data.charts.dailyTrend} />
          </Col>
          
          <Col xs={24} lg={8}>
            <TopExpenseChart data={data.charts.topExpenses} />
          </Col>
        </Row>

        <Row gutter={[16, 16]} style={{ marginTop: 24 }}>
          <Col xs={24}>
            <MonthlyChart 
              data={data.charts.monthlyTrend}
              selectedYear={selectedYear} 
              onYearChange={handleYearChange}
            />
          </Col>
        </Row>

      </div>
    </Spin>
  );
}