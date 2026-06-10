import {
  DashboardOutlined, TeamOutlined, UserOutlined, BookOutlined,
  CalendarOutlined, FileTextOutlined, DollarOutlined, ReadOutlined,
  CarOutlined, HomeOutlined, PlayCircleOutlined, MailOutlined,
  BarChartOutlined, IdcardOutlined, SolutionOutlined,
  TrophyOutlined, SafetyOutlined,
} from '@ant-design/icons';
import React from 'react';

export const adminMenu = [
  { path: '/admin/dashboard', icon: <DashboardOutlined />, name: 'Dashboard' },
  {
    path: '/admin/students-group', icon: <TeamOutlined />, name: 'Students',
    routes: [
      { path: '/admin/students', name: 'All Students' },
      { path: '/admin/students/new', name: 'Admissions' },
      { path: '/admin/students/enrollment', name: 'Enrollment' },
      { path: '/admin/students/attendance', name: 'Attendance' },
      { path: '/admin/students/transfers', name: 'Transfers' },
      { path: '/admin/students/alumni', name: 'Alumni' },
    ],
  },
  {
    path: '/admin/faculty-group', icon: <IdcardOutlined />, name: 'Faculty & Staff',
    routes: [
      { path: '/admin/faculty', name: 'All Faculty' },
      { path: '/admin/faculty/attendance', name: 'Staff Attendance' },
      { path: '/admin/faculty/leave', name: 'Leave Management' },
      { path: '/admin/faculty/payroll', name: 'Payroll' },
      { path: '/admin/faculty/performance', name: 'Performance' },
    ],
  },
  {
    path: '/admin/academics-group', icon: <BookOutlined />, name: 'Academics',
    routes: [
      { path: '/admin/academics/courses', name: 'Courses' },
      { path: '/admin/academics/curriculum', name: 'Curriculum' },
      { path: '/admin/academics/semesters', name: 'Semesters' },
      { path: '/admin/academics/class-allocation', name: 'Class Allocation' },
      { path: '/admin/academics/calendar', name: 'Academic Calendar' },
    ],
  },
  {
    path: '/admin/exam-group', icon: <SolutionOutlined />, name: 'Examination',
    routes: [
      { path: '/admin/exam/schedule', name: 'Exam Schedule' },
      { path: '/admin/exam/hall-tickets', name: 'Hall Tickets' },
      { path: '/admin/exam/marks', name: 'Marks Entry' },
      { path: '/admin/exam/grading', name: 'Grading' },
      { path: '/admin/exam/results', name: 'Results' },
      { path: '/admin/exam/report-cards', name: 'Report Cards' },
    ],
  },
  {
    path: '/admin/fee-group', icon: <DollarOutlined />, name: 'Fee & Finance',
    routes: [
      { path: '/admin/fee/structure', name: 'Fee Structure' },
      { path: '/admin/fee/payments', name: 'Payments' },
      { path: '/admin/fee/scholarships', name: 'Scholarships' },
      { path: '/admin/fee/fines', name: 'Fines & Dues' },
      { path: '/admin/fee/reports', name: 'Finance Reports' },
    ],
  },
  {
    path: '/admin/library-group', icon: <ReadOutlined />, name: 'Library',
    routes: [
      { path: '/admin/library/catalog', name: 'Book Catalog' },
      { path: '/admin/library/issue-return', name: 'Issue / Return' },
      { path: '/admin/library/fines', name: 'Library Fines' },
      { path: '/admin/library/digital', name: 'Digital Library' },
    ],
  },
  {
    path: '/admin/transport-group', icon: <CarOutlined />, name: 'Transport',
    routes: [
      { path: '/admin/transport/routes', name: 'Routes' },
      { path: '/admin/transport/tracking', name: 'Vehicle Tracking' },
      { path: '/admin/transport/drivers', name: 'Driver Management' },
    ],
  },
  {
    path: '/admin/hostel-group', icon: <HomeOutlined />, name: 'Hostel',
    routes: [
      { path: '/admin/hostel/rooms', name: 'Room Allocation' },
      { path: '/admin/hostel/visitors', name: 'Visitor Management' },
      { path: '/admin/hostel/mess', name: 'Mess Management' },
      { path: '/admin/hostel/fees', name: 'Hostel Fees' },
    ],
  },
  {
    path: '/admin/lms-group', icon: <PlayCircleOutlined />, name: 'Online Learning',
    routes: [
      { path: '/admin/lms/courses', name: 'Courses' },
      { path: '/admin/lms/assignments', name: 'Assignments' },
      { path: '/admin/lms/tests', name: 'Online Tests' },
      { path: '/admin/lms/forums', name: 'Forums' },
    ],
  },
  {
    path: '/admin/communication-group', icon: <MailOutlined />, name: 'Communication',
    routes: [
      { path: '/admin/communication/notifications', name: 'Notifications' },
      { path: '/admin/communication/circulars', name: 'Circulars' },
      { path: '/admin/communication/portals', name: 'Portal Settings' },
    ],
  },
  {
    path: '/admin/reports-group', icon: <BarChartOutlined />, name: 'Reports & Analytics',
    routes: [
      { path: '/admin/reports/academic', name: 'Academic Reports' },
      { path: '/admin/reports/attendance', name: 'Attendance Reports' },
      { path: '/admin/reports/financial', name: 'Financial Reports' },
      { path: '/admin/reports/performance', name: 'Performance Analytics' },
    ],
  },
  {
    path: '/admin/settings-group', icon: <SafetyOutlined />, name: 'Administration',
    routes: [
      { path: '/admin/settings/users', name: 'User Management' },
      { path: '/admin/settings/roles', name: 'Role & Permissions' },
      { path: '/admin/settings/audit', name: 'Audit Logs' },
      { path: '/admin/settings/backup', name: 'Backup & Restore' },
    ],
  },
];

export const staffMenu = [
  { path: '/staff/dashboard', icon: <DashboardOutlined />, name: 'Dashboard' },
  { path: '/staff/profile', icon: <UserOutlined />, name: 'My Profile' },
  { path: '/staff/attendance', icon: <CalendarOutlined />, name: 'My Attendance' },
  {
    path: '/staff/leave-group', icon: <FileTextOutlined />, name: 'My Leave',
    routes: [
      { path: '/staff/leave', name: 'Apply Leave' },
      { path: '/staff/leave/history', name: 'Leave History' },
    ],
  },
  { path: '/staff/timetable', icon: <CalendarOutlined />, name: 'My Timetable' },
  { path: '/staff/payslips', icon: <DollarOutlined />, name: 'My Payslips' },
  {
    path: '/staff/academics-group', icon: <BookOutlined />, name: 'Academics',
    routes: [
      { path: '/staff/courses', name: 'My Courses' },
      { path: '/staff/academics/calendar', name: 'Academic Calendar' },
    ],
  },
  {
    path: '/staff/exam-group', icon: <SolutionOutlined />, name: 'Examination',
    routes: [
      { path: '/staff/exam-schedule', name: 'Exam Schedule' },
      { path: '/staff/marks-entry', name: 'Mark Entry' },
    ],
  },
  {
    path: '/staff/students-group', icon: <TeamOutlined />, name: 'Students',
    routes: [
      { path: '/staff/mark-attendance', name: 'Mark Attendance' },
      { path: '/staff/student-attendance', name: 'View Attendance' },
    ],
  },
  {
    path: '/staff/lms-group', icon: <PlayCircleOutlined />, name: 'Online Learning',
    routes: [
      { path: '/staff/lms/materials', name: 'Course Materials' },
      { path: '/staff/lms/assignments', name: 'Assignments' },
    ],
  },
  { path: '/staff/announcements', icon: <MailOutlined />, name: 'Communication' },
];

export const studentMenu = [
  { path: '/student/dashboard', icon: <DashboardOutlined />, name: 'Dashboard' },
  { path: '/student/profile', icon: <UserOutlined />, name: 'My Profile' },
  { path: '/student/attendance', icon: <CalendarOutlined />, name: 'My Attendance' },
  { path: '/student/timetable', icon: <CalendarOutlined />, name: 'My Timetable' },
  {
    path: '/student/academics-group', icon: <BookOutlined />, name: 'Academics',
    routes: [
      { path: '/student/courses', name: 'My Courses' },
      { path: '/student/academics/calendar', name: 'Academic Calendar' },
    ],
  },
  {
    path: '/student/exam-group', icon: <SolutionOutlined />, name: 'Examinations',
    routes: [
      { path: '/student/exams', name: 'Exam Schedule' },
      { path: '/student/exams/hall-ticket', name: 'Hall Ticket' },
      { path: '/student/marks', name: 'My Results' },
      { path: '/student/exams/report-card', name: 'Report Card' },
    ],
  },
  {
    path: '/student/fee-group', icon: <DollarOutlined />, name: 'My Fees',
    routes: [
      { path: '/student/fees', name: 'Fee Details' },
      { path: '/student/fees/history', name: 'Payment History' },
    ],
  },
  {
    path: '/student/library-group', icon: <ReadOutlined />, name: 'Library',
    routes: [
      { path: '/student/library', name: 'My Books' },
      { path: '/student/library/digital', name: 'Digital Library' },
    ],
  },
  { path: '/student/transport', icon: <CarOutlined />, name: 'Transport' },
  { path: '/student/hostel', icon: <HomeOutlined />, name: 'Hostel' },
  {
    path: '/student/lms-group', icon: <PlayCircleOutlined />, name: 'Online Learning',
    routes: [
      { path: '/student/lms', name: 'My Courses' },
      { path: '/student/assignments', name: 'Assignments' },
      { path: '/student/lms/tests', name: 'Online Tests' },
      { path: '/student/lms/forums', name: 'Forums' },
    ],
  },
  { path: '/student/announcements', icon: <MailOutlined />, name: 'Communication' },
];

export const parentMenu = [
  { path: '/parent/dashboard', icon: <DashboardOutlined />, name: 'Dashboard' },
  { path: '/parent/child/profile', icon: <UserOutlined />, name: "Child's Profile" },
  { path: '/parent/child/attendance', icon: <CalendarOutlined />, name: 'Attendance' },
  {
    path: '/parent/exam-group', icon: <TrophyOutlined />, name: 'Exam Results',
    routes: [
      { path: '/parent/child/results', name: 'Result History' },
      { path: '/parent/child/report-card', name: 'Report Card' },
    ],
  },
  {
    path: '/parent/fee-group', icon: <DollarOutlined />, name: 'Fee Details',
    routes: [
      { path: '/parent/child/fees', name: 'Fee Summary' },
      { path: '/parent/child/fees/history', name: 'Payment History' },
    ],
  },
  { path: '/parent/announcements', icon: <MailOutlined />, name: 'School Announcements' },
];
