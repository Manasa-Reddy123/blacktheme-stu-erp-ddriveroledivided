import React, { Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { Spin } from 'antd';

import AuthLayout from '../layouts/AuthLayout';
import AdminLayout from '../layouts/AdminLayout';
import StaffLayout from '../layouts/StaffLayout';
import StudentLayout from '../layouts/StudentLayout';
import ParentLayout from '../layouts/ParentLayout';
import ProtectedRoute from './ProtectedRoute';
import ComingSoon from '../components/common/ComingSoon';

import LoginPage from '../pages/auth/LoginPage';
import NotFoundPage from '../pages/errors/NotFoundPage';
import UnauthorizedPage from '../pages/errors/UnauthorizedPage';

import AdminDashboard from '../pages/admin/AdminDashboard';
import StaffDashboard from '../pages/staff/StaffDashboard';
import StudentDashboard from '../pages/student/StudentDashboard';
import ParentDashboard from '../pages/parent/ParentDashboard';

const Fallback = <div style={{ minHeight: 200, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Spin /></div>;

// Stub page factory for modules not yet built
const stub = (title) => () => <ComingSoon title={title} />;

// --- Admin stubs ---
const StudentList       = stub('All Students');
const Admissions        = stub('Admissions');
const Enrollment        = stub('Enrollment');
const StudentAttendance = stub('Student Attendance');
const Transfers         = stub('Transfers');
const Alumni            = stub('Alumni');
const FacultyList       = stub('All Faculty');
const StaffAttendance   = stub('Staff Attendance');
const LeaveManagement   = stub('Leave Management');
const Payroll           = stub('Payroll');
const Performance       = stub('Performance Evaluation');
const CoursesAdmin      = stub('Courses');
const Curriculum        = stub('Curriculum');
const Semesters         = stub('Semesters');
const ClassAllocation   = stub('Class Allocation');
const AcademicCalendar  = stub('Academic Calendar');
const ExamSchedule      = stub('Exam Schedule');
const HallTickets       = stub('Hall Tickets');
const MarksEntryAdmin   = stub('Marks Entry');
const Grading           = stub('Grading');
const Results           = stub('Results');
const ReportCards       = stub('Report Cards');
const FeeStructure      = stub('Fee Structure');
const Payments          = stub('Payments');
const Scholarships      = stub('Scholarships');
const Fines             = stub('Fines & Dues');
const FinanceReports    = stub('Finance Reports');
const BookCatalog       = stub('Book Catalog');
const IssueReturn       = stub('Issue / Return');
const LibraryFines      = stub('Library Fines');
const DigitalLibrary    = stub('Digital Library');
const TransportRoutes   = stub('Transport Routes');
const VehicleTracking   = stub('Vehicle Tracking');
const DriverMgmt        = stub('Driver Management');
const RoomAllocation    = stub('Room Allocation');
const VisitorMgmt       = stub('Visitor Management');
const Mess              = stub('Mess Management');
const HostelFees        = stub('Hostel Fees');
const LMSCourses        = stub('LMS Courses');
const Assignments       = stub('Assignments');
const OnlineTests       = stub('Online Tests');
const Forums            = stub('Forums');
const Notifications     = stub('Notifications');
const Circulars         = stub('Circulars');
const PortalSettings    = stub('Portal Settings');
const AcademicReports   = stub('Academic Reports');
const AttendanceReports = stub('Attendance Reports');
const FinancialReports  = stub('Financial Reports');
const PerfAnalytics     = stub('Performance Analytics');
const UserMgmt          = stub('User Management');
const RolePerms         = stub('Role & Permissions');
const AuditLogs         = stub('Audit Logs');
const Backup            = stub('Backup & Restore');

// --- Staff stubs ---
const StaffProfile    = stub('My Profile');
const StaffAttend     = stub('My Attendance');
const StaffLeave      = stub('My Leave');
const StaffLeaveHist  = stub('Leave History');
const StaffTimetable  = stub('My Timetable');
const StaffPayslips   = stub('My Payslips');
const StaffCourses    = stub('My Courses');
const MarkAttendance  = stub('Mark Attendance');
const StaffMarks      = stub('Marks Entry');
const StaffExamView   = stub('Exam Schedule');
const StaffAnnounce   = stub('Announcements');
const StaffCalendar   = stub('Academic Calendar');
const StaffMaterials  = stub('Course Materials');
const StaffAssign     = stub('Assignments');
const StaffStudentAtt = stub('Student Attendance View');

// --- Student stubs ---
const StudentProfile  = stub('My Profile');
const StudentAttend   = stub('My Attendance');
const StudentTimetab  = stub('My Timetable');
const StudentCourses  = stub('My Courses');
const StudentCal      = stub('Academic Calendar');
const StudentExams    = stub('Exam Schedule');
const HallTicketS     = stub('Hall Ticket');
const StudentMarks    = stub('My Results');
const StudentRC       = stub('Report Card');
const StudentFees     = stub('Fee Details');
const StudentFeeHist  = stub('Payment History');
const StudentLibrary  = stub('My Books');
const StudentDL       = stub('Digital Library');
const StudentTransp   = stub('My Transport');
const StudentHostel   = stub('My Hostel');
const StudentLMS      = stub('My Courses — LMS');
const StudentAssign   = stub('My Assignments');
const StudentTests    = stub('Online Tests');
const StudentForums   = stub('Forums');
const StudentAnnounce = stub('Announcements');

// --- Parent stubs ---
const ChildProfile    = stub("Child's Profile");
const ChildAttend     = stub('Child Attendance');
const ChildResults    = stub('Exam Results');
const ChildRC         = stub('Report Card');
const ChildFees       = stub('Fee Details');
const ChildFeeHist    = stub('Payment History');
const ParentAnnounce  = stub('School Announcements');

export default function AppRouter() {
  return (
    <Suspense fallback={Fallback}>
      <Routes>
        {/* Public */}
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<LoginPage />} />
        </Route>
        <Route path="/unauthorized" element={<UnauthorizedPage />} />

        {/* Admin */}
        <Route element={<ProtectedRoute allowedRoles={['admin']} />}>
          <Route element={<AdminLayout />}>
            <Route path="/admin/dashboard"                   element={<AdminDashboard />} />
            <Route path="/admin/students"                    element={<StudentList />} />
            <Route path="/admin/students/new"                element={<Admissions />} />
            <Route path="/admin/students/enrollment"         element={<Enrollment />} />
            <Route path="/admin/students/attendance"         element={<StudentAttendance />} />
            <Route path="/admin/students/transfers"          element={<Transfers />} />
            <Route path="/admin/students/alumni"             element={<Alumni />} />
            <Route path="/admin/faculty"                     element={<FacultyList />} />
            <Route path="/admin/faculty/attendance"          element={<StaffAttendance />} />
            <Route path="/admin/faculty/leave"               element={<LeaveManagement />} />
            <Route path="/admin/faculty/payroll"             element={<Payroll />} />
            <Route path="/admin/faculty/performance"         element={<Performance />} />
            <Route path="/admin/academics/courses"           element={<CoursesAdmin />} />
            <Route path="/admin/academics/curriculum"        element={<Curriculum />} />
            <Route path="/admin/academics/semesters"         element={<Semesters />} />
            <Route path="/admin/academics/class-allocation"  element={<ClassAllocation />} />
            <Route path="/admin/academics/calendar"          element={<AcademicCalendar />} />
            <Route path="/admin/exam/schedule"               element={<ExamSchedule />} />
            <Route path="/admin/exam/hall-tickets"           element={<HallTickets />} />
            <Route path="/admin/exam/marks"                  element={<MarksEntryAdmin />} />
            <Route path="/admin/exam/grading"                element={<Grading />} />
            <Route path="/admin/exam/results"                element={<Results />} />
            <Route path="/admin/exam/report-cards"           element={<ReportCards />} />
            <Route path="/admin/fee/structure"               element={<FeeStructure />} />
            <Route path="/admin/fee/payments"                element={<Payments />} />
            <Route path="/admin/fee/scholarships"            element={<Scholarships />} />
            <Route path="/admin/fee/fines"                   element={<Fines />} />
            <Route path="/admin/fee/reports"                 element={<FinanceReports />} />
            <Route path="/admin/library/catalog"             element={<BookCatalog />} />
            <Route path="/admin/library/issue-return"        element={<IssueReturn />} />
            <Route path="/admin/library/fines"               element={<LibraryFines />} />
            <Route path="/admin/library/digital"             element={<DigitalLibrary />} />
            <Route path="/admin/transport/routes"            element={<TransportRoutes />} />
            <Route path="/admin/transport/tracking"          element={<VehicleTracking />} />
            <Route path="/admin/transport/drivers"           element={<DriverMgmt />} />
            <Route path="/admin/hostel/rooms"                element={<RoomAllocation />} />
            <Route path="/admin/hostel/visitors"             element={<VisitorMgmt />} />
            <Route path="/admin/hostel/mess"                 element={<Mess />} />
            <Route path="/admin/hostel/fees"                 element={<HostelFees />} />
            <Route path="/admin/lms/courses"                 element={<LMSCourses />} />
            <Route path="/admin/lms/assignments"             element={<Assignments />} />
            <Route path="/admin/lms/tests"                   element={<OnlineTests />} />
            <Route path="/admin/lms/forums"                  element={<Forums />} />
            <Route path="/admin/communication/notifications" element={<Notifications />} />
            <Route path="/admin/communication/circulars"     element={<Circulars />} />
            <Route path="/admin/communication/portals"       element={<PortalSettings />} />
            <Route path="/admin/reports/academic"            element={<AcademicReports />} />
            <Route path="/admin/reports/attendance"          element={<AttendanceReports />} />
            <Route path="/admin/reports/financial"           element={<FinancialReports />} />
            <Route path="/admin/reports/performance"         element={<PerfAnalytics />} />
            <Route path="/admin/settings/users"              element={<UserMgmt />} />
            <Route path="/admin/settings/roles"              element={<RolePerms />} />
            <Route path="/admin/settings/audit"              element={<AuditLogs />} />
            <Route path="/admin/settings/backup"             element={<Backup />} />
            <Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />
          </Route>
        </Route>

        {/* Staff */}
        <Route element={<ProtectedRoute allowedRoles={['staff']} />}>
          <Route element={<StaffLayout />}>
            <Route path="/staff/dashboard"         element={<StaffDashboard />} />
            <Route path="/staff/profile"           element={<StaffProfile />} />
            <Route path="/staff/attendance"        element={<StaffAttend />} />
            <Route path="/staff/leave"             element={<StaffLeave />} />
            <Route path="/staff/leave/history"     element={<StaffLeaveHist />} />
            <Route path="/staff/timetable"         element={<StaffTimetable />} />
            <Route path="/staff/payslips"          element={<StaffPayslips />} />
            <Route path="/staff/courses"           element={<StaffCourses />} />
            <Route path="/staff/mark-attendance"   element={<MarkAttendance />} />
            <Route path="/staff/marks-entry"       element={<StaffMarks />} />
            <Route path="/staff/exam-schedule"     element={<StaffExamView />} />
            <Route path="/staff/announcements"     element={<StaffAnnounce />} />
            <Route path="/staff/academics/calendar" element={<StaffCalendar />} />
            <Route path="/staff/lms/materials"     element={<StaffMaterials />} />
            <Route path="/staff/lms/assignments"   element={<StaffAssign />} />
            <Route path="/staff/student-attendance" element={<StaffStudentAtt />} />
            <Route path="/staff" element={<Navigate to="/staff/dashboard" replace />} />
          </Route>
        </Route>

        {/* Student */}
        <Route element={<ProtectedRoute allowedRoles={['student']} />}>
          <Route element={<StudentLayout />}>
            <Route path="/student/dashboard"          element={<StudentDashboard />} />
            <Route path="/student/profile"            element={<StudentProfile />} />
            <Route path="/student/attendance"         element={<StudentAttend />} />
            <Route path="/student/timetable"          element={<StudentTimetab />} />
            <Route path="/student/courses"            element={<StudentCourses />} />
            <Route path="/student/academics/calendar" element={<StudentCal />} />
            <Route path="/student/exams"              element={<StudentExams />} />
            <Route path="/student/exams/hall-ticket"  element={<HallTicketS />} />
            <Route path="/student/marks"              element={<StudentMarks />} />
            <Route path="/student/exams/report-card"  element={<StudentRC />} />
            <Route path="/student/fees"               element={<StudentFees />} />
            <Route path="/student/fees/history"       element={<StudentFeeHist />} />
            <Route path="/student/library"            element={<StudentLibrary />} />
            <Route path="/student/library/digital"    element={<StudentDL />} />
            <Route path="/student/transport"          element={<StudentTransp />} />
            <Route path="/student/hostel"             element={<StudentHostel />} />
            <Route path="/student/lms"                element={<StudentLMS />} />
            <Route path="/student/assignments"        element={<StudentAssign />} />
            <Route path="/student/lms/tests"          element={<StudentTests />} />
            <Route path="/student/lms/forums"         element={<StudentForums />} />
            <Route path="/student/announcements"      element={<StudentAnnounce />} />
            <Route path="/student" element={<Navigate to="/student/dashboard" replace />} />
          </Route>
        </Route>

        {/* Parent */}
        <Route element={<ProtectedRoute allowedRoles={['parent']} />}>
          <Route element={<ParentLayout />}>
            <Route path="/parent/dashboard"           element={<ParentDashboard />} />
            <Route path="/parent/child/profile"       element={<ChildProfile />} />
            <Route path="/parent/child/attendance"    element={<ChildAttend />} />
            <Route path="/parent/child/results"       element={<ChildResults />} />
            <Route path="/parent/child/report-card"   element={<ChildRC />} />
            <Route path="/parent/child/fees"          element={<ChildFees />} />
            <Route path="/parent/child/fees/history"  element={<ChildFeeHist />} />
            <Route path="/parent/announcements"       element={<ParentAnnounce />} />
            <Route path="/parent" element={<Navigate to="/parent/dashboard" replace />} />
          </Route>
        </Route>

        {/* Redirects */}
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Suspense>
  );
}
