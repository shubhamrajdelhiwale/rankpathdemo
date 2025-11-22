// src/App.jsx
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import ScrollToTop from "./components/ScrollToTop";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import ResetPassword from "./pages/ResetPassword";
import UpdatePassword from "./pages/UpdatePassword";
import AdminRoutes from "./admin/AdminRoutes";

// Pages
import Home from "./pages/Home";
import UPSCTests from "./pages/UPSCTests";
import MockTests from "./pages/MockTests";
import FreeMockTest from "./pages/FreeMockTest";
import FreeTest from "./pages/FreeTest";
import DailyQuiz from "./pages/DailyQuiz";
import TypingTest from "./pages/TypingTest";
import PreviousYearPaper from "./pages/PreviousYearPaper";
import CurrentAffairs from "./pages/CurrentAffairs";
import CAMonthlyMagazines from "./pages/CAMonthlyMagazines";
import EBooks from "./pages/EBooks";
import PracticeBatch from "./pages/PracticeBatch";
import Plans from "./pages/Plans";
import FreeVideos from "./pages/FreeVideos";
import BooksStore from "./pages/BooksStore";
import MyProfile from "./pages/MyProfile";
import ChangePassword from "./pages/ChangePassword";
import MyOrders from "./pages/MyOrders";
import AttemptAnalysis from "./pages/AttemptAnalysis";
import SavedQuestion from "./pages/SavedQuestion";
import ReportedQuestion from "./pages/ReportedQuestion";
import ExamRankCalculator from "./pages/ExamRankCalculator";
import PdfReader from "./pages/PdfReader";
import FullAnswersPage from "./pages/FullAnswersPage";
import SscCgl from "./pages/ssc-cgl";




export default function App() {
  return (
    <div className="flex h-screen bg-[#0d1321] text-white overflow-hidden">

      {/* SIDEBAR */}
      <div className="flex-shrink-0 h-full">
        <Sidebar />
      </div>

      {/* MAIN AREA */}
      <div className="flex flex-col flex-1 h-full">

        {/* NAVBAR */}
        <div className="h-16 bg-gray-900 border-b border-gray-800 sticky top-0 z-50">
          <Navbar />
        </div>

        {/* PAGE CONTENT */}
        <main className="flex-1 overflow-y-auto bg-[#0d1321] px-6 py-6">
          <ScrollToTop />
          

          <Routes>

            {/* ✔ HOME PAGE */}
            <Route path="/" element={<Home />} />

            {/* ✔ LOGIN PAGE INSIDE DASHBOARD */}
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />
            <Route path="/reset-password" element={<ResetPassword />} />
            <Route path="/update-password" element={<UpdatePassword />} />

            {/* All other pages */}
            <Route path="/UPSCTests/*" element={<UPSCTests />} />
            <Route path="/mock-test" element={<MockTests />} />
            <Route path="/free-mock-test" element={<FreeMockTest />} />
            <Route path="/free-test" element={<FreeTest />} />
            <Route path="/daily-quiz" element={<DailyQuiz />} />
            <Route path="/typing-test" element={<TypingTest />} />
            <Route path="/previous-year-paper" element={<PreviousYearPaper />} />
            <Route path="/current-affairs" element={<CurrentAffairs />} />
            <Route path="/ca-monthly-magazines" element={<CAMonthlyMagazines />} />
            <Route path="/e-books" element={<EBooks />} />
            <Route path="/practice-batch" element={<PracticeBatch />} />
            <Route path="/plans" element={<Plans />} />
            <Route path="/free-videos" element={<FreeVideos />} />
            <Route path="/books-store" element={<BooksStore />} />
            <Route path="/my-profile" element={<MyProfile />} />
            <Route path="/change-password" element={<ChangePassword />} />
            <Route path="/my-orders" element={<MyOrders />} />
            <Route path="/attempt-analysis" element={<AttemptAnalysis />} />
            <Route path="/saved-question" element={<SavedQuestion />} />
            <Route path="/reported-question" element={<ReportedQuestion />} />
            <Route path="/exam-rank-calculator" element={<ExamRankCalculator />} />
            <Route path="/pdf-reader" element={<PdfReader />} />
            <Route path="/full-answers/:id" element={<FullAnswersPage />} />
            <Route path="/page/ssc-cgl" element={<SscCgl />} />


            
            {/* 🔥 ADMIN PANEL ROUTES */}
      <Route path="/admin/*" element={<AdminRoutes />} />

          </Routes>
        </main>

      </div>

    </div>
  );
}
