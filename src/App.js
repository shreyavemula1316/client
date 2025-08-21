import React from "react";
import { Routes, Route, Link, Navigate, useNavigate } from "react-router-dom";
import Login from "./routes/auth/Login";
import Register from "./routes/auth/Register";
import ExamsList from "./routes/exams/ExamsList";
import ExamInstructions from "./routes/exams/ExamInstructions";
import TakeExam from "./routes/exams/TakeExam";
import ResultView from "./routes/exams/ResultView";
import Me from "./routes/profile/Me";

function Layout({ children }) {
  const token = localStorage.getItem("jwt");
  const navigate = useNavigate();
  const logout = () => { localStorage.removeItem("jwt"); navigate("/login"); };
  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-white shadow-sm">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center gap-4">
          <Link to="/exams" className="text-xl font-semibold text-primary">Student Exam Module</Link>
          <nav className="ml-auto flex items-center gap-3">
            {token ? (
              <>
                <Link to="/me" className="text-sm hover:underline">My Profile</Link>
                <Link to="/exams" className="text-sm hover:underline">Exams</Link>
                <button onClick={logout} className="ml-2 px-3 py-1 rounded bg-primary text-white text-sm">Logout</button>
              </>
            ) : (
              <>
                <Link to="/login" className="text-sm hover:underline">Login</Link>
                <Link to="/register" className="text-sm hover:underline">Register</Link>
              </>
            )}
          </nav>
        </div>
      </header>

      <main className="flex-1 max-w-4xl mx-auto px-4 py-6">
        {children}
      </main>

      <footer className="bg-white border-t">
        <div className="max-w-4xl mx-auto px-4 py-3 text-sm text-gray-500">
          © {new Date().getFullYear()} Student Exam Module
        </div>
      </footer>
    </div>
  );
}

const Private = ({ children }) => {
  const token = localStorage.getItem("jwt");
  return token ? children : <Navigate to="/login" replace />;
};

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Navigate to="/exams" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/exams" element={<Private><ExamsList /></Private>} />
        <Route path="/exams/:id/instructions" element={<Private><ExamInstructions /></Private>} />
        <Route path="/exams/:id/take" element={<Private><TakeExam /></Private>} />
        <Route path="/results/:attemptId" element={<Private><ResultView /></Private>} />
        <Route path="/me" element={<Private><Me /></Private>} />
        <Route path="*" element={<div className="text-center text-gray-600">Page not found</div>} />
      </Routes>
    </Layout>
  );
}
