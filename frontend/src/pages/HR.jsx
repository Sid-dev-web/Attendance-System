import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';

export default function HR() {
  const [s, setS] = useState(null);
  const [rows, setRows] = useState([]);
  const [date, setDate] = useState('');
  const nav = useNavigate();

  useEffect(() => { api.get('/dashboard/hr').then(r => setS(r.data)); }, []);
  useEffect(() => {
    api.get('/attendance/all', { params: date ? { date } : {} }).then(r => setRows(r.data));
  }, [date]);

  const t = x => (x ? new Date(x).toLocaleTimeString() : '-');
  if (!s) return <p>Loading...</p>;

  return (
    <div className="page">
      <div className="bar">
        <h2>HR Dashboard</h2>
        <button onClick={() => { localStorage.clear(); nav('/'); }}>Logout</button>
      </div>
      <div className="cards">
        <div>Total Employees<b>{s.totalEmployees}</b></div>
        <div>Checked In Today<b>{s.checkedInToday}</b></div>
        <div>Late Today<b>{s.lateToday}</b></div>
        <div>Not Checked In<b>{s.notCheckedIn}</b></div>
      </div>
      <label>Filter by date: <input type="date" value={date} onChange={e => setDate(e.target.value)} /></label>
      <div className="scroll">
        <table>
          <thead><tr><th>Date</th><th>Employee</th><th>In</th><th>Out</th><th>Hours</th><th>Status</th><th>Leave Deducted</th></tr></thead>
          <tbody>
            {rows.map(r => (
              <tr key={r._id}>
                <td>{r.date}</td><td>{r.user?.name}</td><td>{t(r.checkIn)}</td><td>{t(r.checkOut)}</td>
                <td>{r.workingHours}</td><td>{r.status}{r.isLate ? ' (Late)' : ''}</td><td>{r.leaveDeducted}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}