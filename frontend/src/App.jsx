import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Employee from './pages/Employee';
import HR from './pages/HR';

const Guard = ({ role, children }) => {
  const u = JSON.parse(localStorage.getItem('user') || 'null');
  return u && u.role === role ? children : <Navigate to="/" />;
};

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/employee" element={<Guard role="employee"><Employee /></Guard>} />
        <Route path="/hr" element={<Guard role="hr"><HR /></Guard>} />
      </Routes>
    </BrowserRouter>
  );
}