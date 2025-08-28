import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Register from './Register';
import Login from './Login'
import ProtectedRoute from './components/ProtectedRoute';
import QuizPage from './pages/QuizPage';
import CareerList from './components/CareerList';
import ResumeUpload from './components/ResumeUpload';
import JobTracker from './components/JobTracker';
import ResumeHistory from './components/ResumeHistory';
import Dashboard from './pages/Dashboard';
import PrivateRoute from './components/PrivateRoute';
function App() {
  return (
    <Router>
      <Routes>
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        {/* ✅ Protected Routes */}
        <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
        <Route path="/quiz" element={
         <ProtectedRoute><QuizPage/></ProtectedRoute> } />
         <Route path="/resume" element={<PrivateRoute><ResumeUpload /></PrivateRoute>} />
        <Route path="/careers" element={<CareerList />} />
        <Route path="/jobs" element={<PrivateRoute><JobTracker /></PrivateRoute>} />
        <Route path="/resume-history" element={<PrivateRoute><ResumeHistory /></PrivateRoute>} />
      </Routes>
    </Router>
  );
}

export default App;
