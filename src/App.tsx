import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { ComplaintProvider } from './context/ComplaintContext';
import { AdminDashboard } from './pages/AdminDashboard';
import { ComplaintDetails } from './pages/ComplaintDetails';
import { ComplaintHistory } from './pages/ComplaintHistory';
import { ReportComplaint } from './pages/ReportComplaint';
import { StudentDashboard } from './pages/StudentDashboard';

export default function App() {
  return (
    <ComplaintProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<StudentDashboard />} />
          <Route path="/report" element={<ReportComplaint />} />
          <Route path="/history" element={<ComplaintHistory />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/complaints/:id" element={<ComplaintDetails />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </ComplaintProvider>
  );
}
