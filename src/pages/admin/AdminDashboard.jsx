import React from 'react';
import { Row, Col, Button, Space, Card, Typography, Tag } from 'antd';
import {
  TeamOutlined, UserOutlined, BookOutlined, DollarOutlined,
  FileDoneOutlined, PlusOutlined, CheckSquareOutlined, BarChartOutlined,
  TrophyOutlined, ExperimentOutlined,
} from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import StatCard from '../../components/dashboard/StatCard';
import RecentActivityFeed from '../../components/dashboard/RecentActivityFeed';
import AlertsNoticePanel from '../../components/dashboard/AlertsNoticePanel';
import useAuth from '../../hooks/useAuth';

const { Title, Text } = Typography;

const DEPT_STATS = [
  { dept: 'CSE',   students: 480, color: '#1a237e' },
  { dept: 'ECE',   students: 360, color: '#1565c0' },
  { dept: 'IT',    students: 240, color: '#0277bd' },
  { dept: 'MECH',  students: 320, color: '#1b5e20' },
  { dept: 'CIVIL', students: 240, color: '#e65100' },
  { dept: 'EEE',   students: 200, color: '#4a148c' },
];

const ACTIVITIES = [
  { type: 'admission',  message: 'New admission: R. Kavitha (CSE, 1st Year) — Roll: 24CS001', time: '10 mins ago' },
  { type: 'payment',    message: 'Tuition fee received — K. Arjun (ECE) ₹85,000', time: '30 mins ago' },
  { type: 'leave',      message: 'Leave approved — Dr. S. Ramesh, CSE Dept (2 days)', time: '1 hr ago' },
  { type: 'exam',       message: 'Semester 4 Internal marks published — ECE Dept', time: '2 hrs ago' },
  { type: 'attendance', message: 'Attendance marked — CSE Sem 3 Section A (62/64 present)', time: '3 hrs ago' },
  { type: 'other',      message: 'Placement drive scheduled — TCS on June 20', time: '4 hrs ago' },
  { type: 'payment',    message: 'Scholarship disbursed — P. Divya (MECH) ₹15,000', time: 'Yesterday' },
  { type: 'alert',      message: 'Lab maintenance: Electronics Lab-2 blocked for 2 days', time: 'Yesterday' },
];

const ALERTS = [
  { severity: 'high',   message: '34 students have attendance below 75% — at risk of hall ticket denial', count: '34' },
  { severity: 'high',   message: 'Internal Assessment marks entry pending — 8 faculty members', count: '8' },
  { severity: 'medium', message: 'Tuition fee dues > 30 days — 52 students', count: '52' },
  { severity: 'medium', message: '5 leave requests awaiting HOD approval', count: '5' },
  { severity: 'low',    message: 'Semester 5 exam registration closes in 3 days', count: null },
  { severity: 'info',   message: 'Campus placement season starts July 2026 — update student eligibility', count: null },
];

export default function AdminDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <Title level={4} style={{ margin: 0 }}>Welcome back, {user?.name}</Title>
        <Text type="secondary">Sri Venkateswara College of Engineering · Academic Year 2025–26</Text>
      </div>

      {/* Stat Cards */}
      <Row gutter={[16, 16]} style={{ marginBottom: 16 }}>
        <Col xs={24} sm={12} lg={8} xl={24 / 5}>
          <StatCard
            title="Total Students"
            value={1840}
            icon={<TeamOutlined />}
            color="#1a237e"
            trend="up"
            trendValue="+62 this year"
            footer="B.Tech — 6 branches"
            onClick={() => navigate('/admin/students')}
          />
        </Col>
        <Col xs={24} sm={12} lg={8} xl={24 / 5}>
          <StatCard
            title="Faculty & Staff"
            value={148}
            icon={<UserOutlined />}
            color="#1565c0"
            footer="Teaching: 112 · Non-Teaching: 36"
            onClick={() => navigate('/admin/faculty')}
          />
        </Col>
        <Col xs={24} sm={12} lg={8} xl={24 / 5}>
          <StatCard
            title="Active Departments"
            value={6}
            icon={<BookOutlined />}
            color="#0277bd"
            footer="CSE · ECE · IT · MECH · CIVIL · EEE"
          />
        </Col>
        <Col xs={24} sm={12} lg={8} xl={24 / 5}>
          <StatCard
            title="Fee Collected Today"
            value={342000}
            prefix="₹"
            icon={<DollarOutlined />}
            color="#2e7d32"
            trend="up"
            trendValue="+22% vs yesterday"
            onClick={() => navigate('/admin/fee/payments')}
          />
        </Col>
        <Col xs={24} sm={12} lg={8} xl={24 / 5}>
          <StatCard
            title="Placement Offers"
            value={312}
            icon={<TrophyOutlined />}
            color="#f57f17"
            trend="up"
            trendValue="+48 vs last year"
            footer="2025–26 batch · Avg pkg: ₹6.2 LPA"
            onClick={() => navigate('/admin/placement/statistics')}
          />
        </Col>
      </Row>

      {/* Quick Actions */}
      <Card style={{ borderRadius: 12, marginBottom: 16 }} bodyStyle={{ padding: '16px 24px' }}>
        <Space size={12} wrap>
          <Text strong style={{ marginRight: 8 }}>Quick Actions:</Text>
          <Button type="primary" icon={<PlusOutlined />} onClick={() => navigate('/admin/students/new')}>
            New Admission
          </Button>
          <Button icon={<CheckSquareOutlined />} onClick={() => navigate('/admin/students/attendance')}>
            Attendance Overview
          </Button>
          <Button icon={<FileDoneOutlined />} onClick={() => navigate('/admin/exam/marks')}>
            Internal Marks Entry
          </Button>
          <Button icon={<TrophyOutlined />} onClick={() => navigate('/admin/placement/drives')}>
            Schedule Drive
          </Button>
          <Button icon={<ExperimentOutlined />} onClick={() => navigate('/admin/lab/schedule')}>
            Lab Schedule
          </Button>
          <Button icon={<BarChartOutlined />} onClick={() => navigate('/admin/reports/academic')}>
            NAAC Report
          </Button>
        </Space>
      </Card>

      {/* Dept Enrollment + Charts */}
      <Row gutter={[16, 16]} style={{ marginBottom: 16 }}>
        <Col xs={24} lg={12}>
          <Card
            title="Department-wise Enrollment — 2025–26"
            style={{ borderRadius: 12 }}
            bodyStyle={{ padding: '16px 24px' }}
          >
            {DEPT_STATS.map((d) => (
              <div key={d.dept} style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10 }}>
                <Tag color={d.color} style={{ minWidth: 52, textAlign: 'center', fontWeight: 600 }}>{d.dept}</Tag>
                <div style={{ flex: 1, background: '#f5f5f5', borderRadius: 4, overflow: 'hidden', height: 20 }}>
                  <div
                    style={{
                      width: `${(d.students / 480) * 100}%`,
                      background: d.color,
                      height: '100%',
                      borderRadius: 4,
                      transition: 'width 0.6s',
                    }}
                  />
                </div>
                <Text style={{ minWidth: 40, textAlign: 'right', fontSize: 13 }}>{d.students}</Text>
              </div>
            ))}
          </Card>
        </Col>
        <Col xs={24} lg={12}>
          <Card
            title="Fee Collection — June 2026"
            style={{ borderRadius: 12 }}
            bodyStyle={{ padding: '16px 24px', height: 224 }}
          >
            <div
              style={{
                height: '100%',
                background: 'linear-gradient(135deg, #e8f5e9 0%, #c8e6c9 100%)',
                borderRadius: 8,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Text type="secondary">Bar chart — @ant-design/plots (Phase 2)</Text>
            </div>
          </Card>
        </Col>
      </Row>

      {/* Activity + Alerts */}
      <Row gutter={[16, 16]}>
        <Col xs={24} lg={12}>
          <RecentActivityFeed activities={ACTIVITIES} />
        </Col>
        <Col xs={24} lg={12}>
          <AlertsNoticePanel alerts={ALERTS} />
        </Col>
      </Row>
    </div>
  );
}
