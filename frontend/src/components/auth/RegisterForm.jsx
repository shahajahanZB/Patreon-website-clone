import React, { useState } from 'react';
import { register } from '../../services/apiService';

const RegisterForm = () => {
  const [form, setForm] = useState({ username: '', email: '', password: '', full_name: '', role: 'patron' });
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      await register(form);
      setSuccess('Registration successful!');
      setError('');
    } catch (err) {
      setError('Registration failed');
      setSuccess('');
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: 300, margin: '2rem auto' }}>
      <h2>Register</h2>
      <input name="username" placeholder="Username" value={form.username} onChange={handleChange} required />
      <input name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} required />
      <input name="password" type="password" placeholder="Password" value={form.password} onChange={handleChange} required />
      <input name="full_name" placeholder="Full Name" value={form.full_name} onChange={handleChange} />
      <select name="role" value={form.role} onChange={handleChange}>
        <option value="patron">Patron</option>
        <option value="creator">Creator</option>
      </select>
      <button type="submit">Register</button>
      {success && <div style={{ color: 'green' }}>{success}</div>}
      {error && <div style={{ color: 'red' }}>{error}</div>}
    </form>
  );
};

export default RegisterForm;
