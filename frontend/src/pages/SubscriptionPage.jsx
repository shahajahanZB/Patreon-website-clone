import React, { useContext, useState } from 'react';
import { subscribe } from '../services/apiService';
import { AuthContext } from '../contexts/AuthContext';

const SubscriptionPage = () => {
  const { token } = useContext(AuthContext);
  const [form, setForm] = useState({ creator_id: '', tier_id: '', payment_method_id: '' });
  const [message, setMessage] = useState('');

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      await subscribe(form);
      setMessage('Subscription successful!');
    } catch {
      setMessage('Subscription failed');
    }
  };

  if (!token) return <div>Please login to subscribe.</div>;

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: 400, margin: '2rem auto' }}>
      <h2>Subscribe to a Creator</h2>
      <input name="creator_id" placeholder="Creator ID" value={form.creator_id} onChange={handleChange} required />
      <input name="tier_id" placeholder="Tier ID" value={form.tier_id} onChange={handleChange} required />
      <input name="payment_method_id" placeholder="Payment Method ID" value={form.payment_method_id} onChange={handleChange} required />
      <button type="submit">Subscribe</button>
      {message && <div>{message}</div>}
    </form>
  );
};

export default SubscriptionPage;
