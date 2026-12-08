import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';

export default function Login() {
  const [isReg, setReg] = useState(false);
  const [f, setF] = useState({ name: '', email: '', password: '' });
  const [err, setErr] = useState('');
  const nav = useNavigate();
  const ch = k => e => setF({ ...f, [k]: e.target.value });

  const submit = async e => {
    e.preventDefault(); setErr('');
    try {
      const { data } = await api.post(isReg ? '/auth/register' : '/auth/login', f);
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      nav(data.user.role === 'hr' ? '/hr' : '/employee');
    } catch (x) { setErr(x.response?.data?.message || 'Something went wrong'); }
  };

  return (
    <div className="card">
      <h2>{isReg ? 'Register' : 'Login'}</h2>
      <form onSubmit={submit}>
        {isReg && <input placeholder="Name" value={f.name} onChange={ch('name')} />}
        <input placeholder="Email" value={f.email} onChange={ch('email')} />
        <input type="password" placeholder="Password (min 6)" value={f.password} onChange={ch('password')} />
        {err && <p className="err">{err}</p>}
        <button>{isReg ? 'Register' : 'Login'}</button>
      </form>
      <p className="link" onClick={() => setReg(!isReg)}>
        {isReg ? 'Have an account? Login' : 'New employee? Register'}
      </p>
    </div>
  );
}