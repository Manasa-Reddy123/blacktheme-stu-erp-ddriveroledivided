import React from 'react';
import { Row, Col, Card, List, Tag, Typography, Space, Progress, Button, Table } from 'antd';
import {
  CalendarOutlined, TrophyOutlined, DollarOutlined, ReadOutlined,
} from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import StatCard from '../../components/dashboard/StatCard';
import TodayTimetable from '../../components/dashboard/TodayTimetable';
import useAuth from '../../hooks/useAuth';

const { Title, Text } = Typography;

const TODAY_PERIODS = [
  { startTime: '08:30', endTime: '09:30', subject: 'Engineering Mathematics III', room: 'LH-3',  class: null },
  { startTime: '09:30', endTime: '10:30', subject: 'Data Structures',             room: 'LH-3',  class: null },
  { startTime: '10:30', endTime: '11:00', subject: 'Break',                       room: null,    class: null },
  { startTime: '11:00', endTime: '13:00', subject: 'DS Lab (Practical)',          room: 'CL-1',  class: null },
  { startTime: '14:00', endTime: '15:00', subject: 'Digital Logic Design',        room: 'LH-3',  class: null },
  { startTime: '15:00', endTime: '16:00', subject: 'Operating Systems',           room: 'LH-3',  class: null },
];

const ASSIGNMENTS = [
  { id: 1, subject: 'Data Structures',    title: 'Binary Search Tree implementation in C', due: '10 Jun', status: 'Pending' },
  { id: 2, subject: 'Engg. Maths III',    title: 'Fourier Transform Problems — Sheet 4',    due: '11 Jun', status: 'Submitted' },
  { id: 3, subject: 'Operating Systems',  title: 'Process Scheduling — Round Robin report', due: '14 Jun', status: 'Pending' },
  { id: 4, subject: 'Digital Logic',      title: 'K-Map Simplification Assignment',         due: '9 Jun',  status: 'Late' },
];

const RECENT_MARKS = [
  { subject: 'Data Structures',     exam: 'IA-1', marks: 42, total: 50, grade: 'A' },
  { subject: 'Engg. Maths III',     exam: 'IA-1', marks: 35, total: 50, grade: 'B+' },
  { subject: 'Operating Systems',   exam: 'IA-1', marks: 44, total: 50, grade: 'A+' },
];

const ANNOUNCEMENTS = [
  { title: 'Semester 3 End Semester Exam timetable released',        date: 'Today' },
  { title: 'IA-2 examinations: June 16–20 (CSE Sem 3)',              date: 'Yesterday' },
  { title: 'TCS placement drive for 2026 batch — register by Jun 18', date: '2 days ago' },
  { title: 'Holiday on June 15 (Bakrid)',                             date: '1 week ago' },
];

const STATUS_COLOR = { Pending: 'orange', Submitted: 'green', Late: 'red' };

export default function StudentDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const attendancePct = 76;
  const feedue = 85000;

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <Title level={4} style={{ margin: 0 }}>Hello, {user?.name}</Title>
        <Text type="secondary">
          Roll No: {user?.id} · B.Tech CSE · 2nd Year · Semester 3 · 2025–26
          &nbsp;<Tag color="#1a237e" style={{ marginLeft: 4 }}>CGPA: 8.4</Tag>
        </Text>
      </div>

      <Row gutter={[16, 16]} style={{ marginBottom: 16 }}>
        <Col xs={24} sm={12} lg={6}>
          <StatCard
            title="My Attendance"
            value={attendancePct}
            suffix="%"
            icon={<CalendarOutlined />}
            color={attendancePct < 75 ? '#d32f2f' : '#2e7d32'}
            footer={attendancePct < 75 ? 'Below 75% — hall ticket at risk!' : '61 / 80 classes attended'}
            extra={
              <Progress
                percent={attendancePct}
                showInfo={false}
                strokeColor={attendancePct < 75 ? '#ff4d4f' : '#52c41a'}
                size="small"
              />
            }
            onClick={() => navigate('/student/attendance')}
          />
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <StatCard
            title="End Sem Exam"
            value="18 Jun"
            icon={<TrophyOutlined />}
            color="#1a237e"
            footer="Data Structures — First paper"
            onClick={() => navigate('/student/exams')}
          />
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <StatCard
            title="Fee Due"
            value={feedue}
            prefix="₹"
            icon={<DollarOutlined />}
            color="#d32f2f"
            footer="Tuition + Dev fee · Due: June 15"
            extra={
              <Button size="small" type="primary" danger onClick={() => navigate('/student/fees')}>
                Pay Now
              </Button>
            }
          />
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <StatCard
            title="Library Books"
            value={2}
            suffix="issued"
            icon={<ReadOutlined />}
            color="#0277bd"
            footer="Return by: Jun 20 · 1 overdue"
            onClick={() => navigate('/student/library')}
          />
        </Col>
      </Row>

      <Row gutter={[16, 16]} style={{ marginBottom: 16 }}>
        <Col xs={24} lg={14}>
          <TodayTimetable periods={TODAY_PERIODS} />
        </Col>
        <Col xs={24} lg={10}>
          <Card
            title="Assignment Deadlines"
            extra={<Typography.Link onClick={() => navigate('/student/assignments')}>View All</Typography.Link>}
            style={{ borderRadius: 12 }}
            bodyStyle={{ padding: '0 24px 16px' }}
          >
            <List
              size="small"
              dataSource={ASSIGNMENTS}
              renderItem={(item) => (
                <List.Item style={{ padding: '10px 0' }}>
                  <Space style={{ width: '100%', justifyContent: 'space-between' }}>
                    <div>
                      <Tag color="blue" style={{ margin: '0 0 4px 0', fontSize: 11 }}>{item.subject}</Tag>
                      <Text style={{ fontSize: 12, display: 'block' }}>{item.title}</Text>
                      <Text type="secondary" style={{ fontSize: 11 }}>Due: {item.due}</Text>
                    </div>
                    <Tag color={STATUS_COLOR[item.status]} style={{ margin: 0 }}>{item.status}</Tag>
                  </Space>
                </List.Item>
              )}
            />
          </Card>
        </Col>
      </Row>

      <Row gutter={[16, 16]}>
        <Col xs={24} lg={12}>
          <Card
            title="IA Marks (Internal Assessment)"
            extra={<Typography.Link onClick={() => navigate('/student/marks')}>View All</Typography.Link>}
            style={{ borderRadius: 12 }}
            bodyStyle={{ padding: '8px 0' }}
          >
            <Table
              size="small"
              dataSource={RECENT_MARKS}
              pagination={false}
              rowKey="subject"
              columns={[
                { title: 'Subject',   dataIndex: 'subject', key: 'subject', ellipsis: true },
                { title: 'Exam',      dataIndex: 'exam',    key: 'exam',    width: 60 },
                {
                  title: 'Marks', key: 'marks',
                  render: (_, r) => `${r.marks}/${r.total}`,
                  width: 70,
                },
                {
                  title: 'Grade', dataIndex: 'grade', key: 'grade', width: 60,
                  render: (g) => <Tag color="blue">{g}</Tag>,
                },
              ]}
            />
          </Card>
        </Col>
        <Col xs={24} lg={12}>
          <Card
            title="Announcements"
            extra={<Typography.Link onClick={() => navigate('/student/announcements')}>View All</Typography.Link>}
            style={{ borderRadius: 12 }}
            bodyStyle={{ padding: '0 24px 16px' }}
          >
            <List
              size="small"
              dataSource={ANNOUNCEMENTS}
              renderItem={(item) => (
                <List.Item style={{ padding: '10px 0' }}>
                  <Space direction="vertical" size={2}>
                    <Text style={{ fontSize: 13 }}>{item.title}</Text>
                    <Text type="secondary" style={{ fontSize: 11 }}>{item.date}</Text>
                  </Space>
                </List.Item>
              )}
            />
          </Card>
        </Col>
      </Row>
    </div>
  );
}
