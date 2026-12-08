import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';

export default function Employee() {
  const [d, setD] = useState(null);
  const [rows, setRows] = useState([]);
  const [msg, setMsg] = useState('');
  const nav = useNavigate();

  const load = async () => {
    setD((await api.get('/dashboard/employee')).data);
    setRows((await api.get('/attendance/me')).data);
  };
  useEffect(() => { load(); }, []);

  const act = async p => {
    try { await api.post('/attendance/' + p); setMsg(''); }
    catch (e) { setMsg(e.response?.data?.message); }
    load();
  };
  const t = s => (s ? new Date(s).toLocaleTimeString() : '-');
  if (!d) return <p>Loading...</p>;

  return (
    <div className="page">
      <div className="bar">
        <h2>Employee Dashboard</h2>
        <button onClick={() => { localStorage.clear(); nav('/'); }}>Logout</button>
      </div>
      <div className="cards">
        <div>Leave Balance<b>{d.leaveBalance}</b></div>
        <div>Hours (month)<b>{d.monthHours}</b></div>
        <div>Present<b>{d.presentDays}</b></div>
        <div>Half Days<b>{d.halfDays}</b></div>
        <div>Absent<b>{d.absentDays}</b></div>
        <div>Late<b>{d.lateDays}</b></div>
      </div>
      <button onClick={() => act('checkin')}>Check In</button>{' '}
      <button onClick={() => act('checkout')}>Check Out</button>
      {msg && <p className="err">{msg}</p>}
      <div className="scroll">
        <table>
          <thead><tr><th>Date</th><th>In</th><th>Out</th><th>Hours</th><th>Status</th><th>Leave Deducted</th></tr></thead>
          <tbody>
            {rows.map(r => (
              <tr key={r._id}>
                <td>{r.date}</td><td>{t(r.checkIn)}</td><td>{t(r.checkOut)}</td>
                <td>{r.workingHours}</td><td>{r.status}{r.isLate ? ' (Late)' : ''}</td><td>{r.leaveDeducted}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}