import React from 'react';
import { Row, Col, Card, List, Tag, Typography, Space, Avatar } from 'antd';
import {
  CheckSquareOutlined, EditOutlined, CalendarOutlined, CloudUploadOutlined,
  TeamOutlined, SolutionOutlined, ClockCircleOutlined,
} from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import StatCard from '../../components/dashboard/StatCard';
import TodayTimetable from '../../components/dashboard/TodayTimetable';
import QuickActions from '../../components/dashboard/QuickActions';
import useAuth from '../../hooks/useAuth';

const { Title, Text } = Typography;

const TODAY_PERIODS = [
  { startTime: '08:30', endTime: '09:30', subject: 'Data Structures',        room: 'CS-204', class: 'CSE Sem 3 - A' },
  { startTime: '09:30', endTime: '10:30', subject: 'Data Structures',        room: 'CS-204', class: 'CSE Sem 3 - B' },
  { startTime: '10:30', endTime: '11:00', subject: 'Break',                  room: null,     class: null },
  { startTime: '11:00', endTime: '13:00', subject: 'DS Lab (Practical)',     room: 'CL-1',   class: 'CSE Sem 3 - A' },
  { startTime: '14:00', endTime: '15:00', subject: 'Design & Analysis of Algorithms', room: 'CS-301', class: 'CSE Sem 5 - A' },
  { startTime: '15:00', endTime: '16:00', subject: 'Design & Analysis of Algorithms', room: 'CS-301', class: 'CSE Sem 5 - B' },
];

const LEAVE_REQUESTS = [
  { id: 1, type: 'EL', days: 2, from: '12 Jun', to: '13 Jun', status: 'Pending',  reason: 'Family function' },
  { id: 2, type: 'SL', days: 1, from: '2 Jun',  to: '2 Jun',  status: 'Approved', reason: 'Medical' },
  { id: 3, type: 'CL', days: 1, from: '28 May', to: '28 May', status: 'Rejected', reason: 'Personal work' },
];

const ANNOUNCEMENTS = [
  { id: 1, title: 'Department Meeting — CSE, June 10 @ 2 PM (Seminar Hall)', date: 'Today',    type: 'meeting' },
  { id: 2, title: 'Semester 3 IA-2 marks submission deadline: June 15',      date: 'Yesterday', type: 'exam' },
  { id: 3, title: 'NBA Accreditation visit — July 5–7, prepare OBE docs',    date: '2 days ago', type: 'academic' },
  { id: 4, title: 'Campus placement training for final years — June 20',     date: '3 days ago', type: 'placement' },
  { id: 5, title: 'Revised academic calendar uploaded for Sem 5 & 6',       date: '1 week ago', type: 'academic' },
];

const STATUS_COLOR = { Pending: 'orange', Approved: 'green', Rejected: 'red' };

export default function StaffDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const quickActions = [
    { label: 'Mark Attendance',  icon: <CheckSquareOutlined />, color: '#1677ff',  onClick: () => navigate('/staff/mark-attendance') },
    { label: 'IA Marks Entry',   icon: <EditOutlined />,        color: '#52c41a',  onClick: () => navigate('/staff/marks-entry') },
    { label: 'Apply Leave',      icon: <CalendarOutlined />,    color: '#faad14',  onClick: () => navigate('/staff/leave') },
    { label: 'Upload Notes',     icon: <CloudUploadOutlined />, color: '#722ed1',  onClick: () => navigate('/staff/lms/materials') },
  ];

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <Title level={4} style={{ margin: 0 }}>Good Morning, {user?.name}</Title>
        <Text type="secondary">Dept of Computer Science & Engineering · 6 periods today · 2 pending tasks</Text>
      </div>

      <div style={{ marginBottom: 16 }}>
        <TodayTimetable periods={TODAY_PERIODS} />
      </div>

      <Row gutter={[16, 16]} style={{ marginBottom: 16 }}>
        <Col xs={24} sm={12} lg={6}>
          <StatCard
            title="Students Present Today"
            value={194}
            suffix="/ 210"
            icon={<TeamOutlined />}
            color="#1677ff"
            footer="CSE Sem 3 & Sem 5 sections"
          />
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <StatCard
            title="Leave Balance"
            value={14}
            suffix="days"
            icon={<CalendarOutlined />}
            color="#52c41a"
            footer="EL: 8 · CL: 4 · SL: 6 remaining"
          />
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <StatCard
            title="IA Marks Pending"
            value={2}
            icon={<SolutionOutlined />}
            color="#e65100"
            footer="IA-2: DS (Sem 3), DAA (Sem 5)"
            onClick={() => navigate('/staff/marks-entry')}
          />
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <StatCard
            title="Next Exam"
            value="18 Jun"
            icon={<ClockCircleOutlined />}
            color="#722ed1"
            footer="Data Structures — Semester 3 End Sem"
          />
        </Col>
      </Row>

      <Row gutter={[16, 16]} style={{ marginBottom: 16 }}>
        <Col xs={24} lg={12}>
          <QuickActions actions={quickActions} />
        </Col>
        <Col xs={24} lg={12}>
          <Card
            title="My Leave Requests"
            extra={<Typography.Link onClick={() => navigate('/staff/leave/history')}>View All</Typography.Link>}
            style={{ borderRadius: 12 }}
            bodyStyle={{ padding: '0 24px 16px' }}
          >
            <List
              size="small"
              dataSource={LEAVE_REQUESTS}
              renderItem={(item) => (
                <List.Item style={{ padding: '10px 0' }}>
                  <Space style={{ width: '100%', justifyContent: 'space-between' }}>
                    <Space>
                      <Tag color="blue" style={{ margin: 0 }}>{item.type}</Tag>
                      <Text style={{ fontSize: 13 }}>{item.from} – {item.to} ({item.days}d)</Text>
                    </Space>
                    <Tag color={STATUS_COLOR[item.status]} style={{ margin: 0 }}>
                      {item.status}
                    </Tag>
                  </Space>
                </List.Item>
              )}
            />
          </Card>
        </Col>
      </Row>

      <Card
        title="Recent Announcements"
        extra={<Typography.Link onClick={() => navigate('/staff/announcements')}>View All</Typography.Link>}
        style={{ borderRadius: 12 }}
        bodyStyle={{ padding: '0 24px 16px' }}
      >
        <List
          size="small"
          dataSource={ANNOUNCEMENTS}
          renderItem={(item) => (
            <List.Item style={{ padding: '10px 0' }}>
              <Space>
                <Avatar size="small" style={{ background: '#1677ff', fontSize: 10 }}>
                  {item.type[0].toUpperCase()}
                </Avatar>
                <div>
                  <Text style={{ fontSize: 13 }}>{item.title}</Text>
                  <br />
                  <Text type="secondary" style={{ fontSize: 11 }}>{item.date}</Text>
                </div>
              </Space>
            </List.Item>
          )}
        />
      </Card>
    </div>
  );
}
