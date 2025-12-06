import React, { useState } from 'react';
import api from '../api';

export default function LoginForm({ onLogin }) {
  const [isRegister, setIsRegister] = useState(false);
  const [form, setForm] = useState({ email: '', password: '', name: '' });
  const [error, setError] = useState('');

  const handleChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const url = isRegister ? '/auth/register' : '/auth/login';
      const res = await api.post(url, form);
      onLogin(res.data.token);
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || 'Error');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      {isRegister && (
        <div>
          <label>Name</label>
          <input name="name" value={form.name} onChange={handleChange} />
        </div>
      )}
      <div>
        <label>Email</label>
        <input name="email" value={form.email} onChange={handleChange} type="email" />
      </div>
      <div>
        <label>Password</label>
        <input name="password" value={form.password} onChange={handleChange} type="password" />
      </div>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <button type="submit" style={{ marginTop: 10 }}>
        {isRegister ? 'Register & Login' : 'Login'}
      </button>
      <p style={{ marginTop: 10 }}>
        {isRegister ? 'Already have an account?' : "Don't have an account?"}{' '}
        <button type="button" onClick={() => setIsRegister((v) => !v)}>
          {isRegister ? 'Login' : 'Register'}
        </button>
      </p>
    </form>
  );
}
