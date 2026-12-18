import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/shared/Navbar";
import Footer from "./components/shared/Footer";
import AdminLayout from "./components/admin/AdminLayout";
import Home from "./pages/public/Home";
import About from "./pages/public/About";
import Login from "./pages/public/Login";
import Contact from "./pages/public/Contact";
import AdminDashboard from "./pages/admin/AdminDashboard";
import UsersUnverified from "./pages/admin/UsersUnverified";
import UsersVerified from "./pages/admin/UsersVerified";
import RollList from "./pages/admin/RollList";
import AddUser from "./pages/admin/AddUser";
import AddEvents from "./pages/admin/AddEvents";
import AddNews from "./pages/admin/AddNews";
import Gallery from "./pages/admin/Gallery";
import ManageCourse from "./pages/admin/ManageCourse";
import ManageClass from "./pages/admin/ManageClass";
import ManageSubject from "./pages/admin/ManageSubject";
import ManageLessons from "./pages/admin/ManageLessons";
import AllLessons from "./pages/admin/AllLessons";
import ManageQuestion from "./pages/admin/ManageQuestion";
import ManageExam from "./pages/admin/ManageExam";
import ExamRegistrations from "./pages/admin/ExamRegistrations";
import ManageResult from "./pages/admin/ManageResult";
import NonPrintedResult from "./pages/admin/NonPrintedResult";
import PrintedResult from "./pages/admin/PrintedResult";
import SupportTickets from "./pages/admin/SupportTickets";
import ChangePassword from "./pages/admin/ChangePassword";
import AddContactDetails from "./pages/admin/AddContactDetails";
import UserDashboard from "./pages/user/UserDashboard";
import UserAccessGate from "./components/user/UserAccessGate";
import UserProfileUpdate from "./pages/user/UserProfileUpdate";
import UserIdCard from "./pages/user/UserIdCard";
import UserChangePassword from "./pages/user/UserChangePassword";
import UserReadCourse from "./pages/user/UserReadCourse";
import UserExam from "./pages/user/UserExam";
import UserExamForm from "./pages/user/UserExamForm";
import UserExamResult from "./pages/user/UserExamResult";
import UserOpenTicket from "./pages/user/UserOpenTicket";
import UserSupportTicket from "./pages/user/UserSupportTicket";
import PublicRegister from "./pages/public/PublicRegister";
import AdminReattemptRequests from "./pages/admin/AdminReattemptRequests";
import AdminDataEntry from "./pages/admin/AdminDataEntry";
import AdminCertificate from "./pages/admin/AdminCertificate";
import AdminTrainingCertificate from "./pages/admin/AdminTrainingCertificate";
import AdminFeedback from "./pages/admin/AdminFeedback";
import UserFeedback from "./pages/user/UserFeedback";
import UserGallery from "./pages/user/UserGallery";
import ManageGuestLectures from "./pages/admin/ManageGuestLectures";
import AdminFacultyMembers from "./pages/admin/AdminFacultyMembers";
import Attendance from "./pages/admin/Attendance";
import ResultReports from "./pages/admin/ResultReports";

function PublicLayout({ children }) {
  return (
    <>
      <Navbar />
      {children}
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <Router>
      <Routes>
        {/* ============ PUBLIC ============ */}
        <Route
          path="/"
          element={
            <PublicLayout>
              <Home />
            </PublicLayout>
          }
        />
        <Route
          path="/about"
          element={
            <PublicLayout>
              <About />
            </PublicLayout>
          }
        />
        <Route
          path="/contact"
          element={
            <PublicLayout>
              <Contact />
            </PublicLayout>
          }
        />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<PublicRegister />} />

        {/* ============ ADMIN ============ */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route
            path="/admin/guest-lectures"
            element={<ManageGuestLectures />}
          />
          <Route path="faculty-members" element={<AdminFacultyMembers />} />

          {/* Users Management */}
          <Route path="users/unverified" element={<UsersUnverified />} />
          <Route path="users/verified" element={<UsersVerified />} />
          <Route path="users/add" element={<AddUser />} />
          <Route path="roll-list" element={<RollList />} />

          {/* ATTENDANCE ROUTE ADD KIYA HAI YAHAN */}
          <Route path="attendance" element={<Attendance />} />

          {/* Data Entry */}
          <Route path="data-entry" element={<AdminDataEntry />} />
          <Route path="certificates" element={<AdminCertificate />} />
          <Route
            path="training-certificates"
            element={<AdminTrainingCertificate />}
          />
          <Route path="feedback" element={<AdminFeedback />} />

          {/* Content Management */}
          <Route path="events" element={<AddEvents />} />
          <Route path="news" element={<AddNews />} />
          <Route path="gallery" element={<Gallery />} />

          {/* Educational Management */}
          <Route path="education/classes" element={<ManageClass />} />
          <Route path="education/courses" element={<ManageCourse />} />
          <Route path="education/subjects" element={<ManageSubject />} />
          <Route path="education/lessons/add" element={<ManageLessons />} />
          <Route path="education/lessons" element={<AllLessons />} />

          {/* Exam Management */}
          <Route path="exam/questions" element={<ManageQuestion />} />
          <Route path="exam/manage" element={<ManageExam />} />
          <Route path="exam/registrations" element={<ExamRegistrations />} />
          <Route path="exam/results" element={<ManageResult />} />
          <Route path="exam/non-printed" element={<NonPrintedResult />} />
          <Route path="exam/printed" element={<PrintedResult />} />
          <Route
            path="exam/reattempt-requests"
            element={<AdminReattemptRequests />}
          />
          <Route path="exam/result-reports" element={<ResultReports />} />

          {/* Support */}
          <Route path="support/non-answered" element={<SupportTickets />} />
          <Route path="support/answered" element={<SupportTickets />} />

          {/* Account */}
          <Route path="change-password" element={<ChangePassword />} />
          <Route path="contact-details" element={<AddContactDetails />} />

          <Route path="*" element={<AdminDashboard />} />
        </Route>

        {/* ============ USER ============ */}
        <Route path="/user" element={<UserAccessGate />}>
          <Route path="dashboard" element={<UserDashboard />} />
          <Route path="feedback" element={<UserFeedback />} />
          <Route path="gallery" element={<UserGallery />} />
          <Route path="account/profile" element={<UserProfileUpdate />} />
          <Route path="account/id-card" element={<UserIdCard />} />
          <Route path="change-password" element={<UserChangePassword />} />
          <Route path="course/read" element={<UserReadCourse />} />
          <Route path="course/exam-form" element={<UserExamForm />} />
          <Route path="course/exam" element={<UserExam />} />
          <Route path="course/result" element={<UserExamResult />} />
          <Route path="support/open" element={<UserOpenTicket />} />
          <Route path="support/tickets" element={<UserSupportTicket />} />
        </Route>
      </Routes>
    </Router>
  );
}
