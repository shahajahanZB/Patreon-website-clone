import React, { useState, useContext } from 'react';
import { createPaymentIntent } from '../../services/apiService';
import { AuthContext } from '../../contexts/AuthContext';

const PaymentForm = () => {
  const { token } = useContext(AuthContext);
  const [form, setForm] = useState({ amount: '', currency: 'usd' });
  const [clientSecret, setClientSecret] = useState('');
  const [message, setMessage] = useState('');

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      const res = await createPaymentIntent(form, token);
      setClientSecret(res.data.client_secret);
      setMessage('Payment intent created!');
    } catch {
      setMessage('Payment failed');
    }
  };

  if (!token) return <div>Please login to pay.</div>;

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: 400, margin: '2rem auto' }}>
      <h2>Stripe Payment</h2>
      <input name="amount" placeholder="Amount (cents)" value={form.amount} onChange={handleChange} required />
      <input name="currency" placeholder="Currency" value={form.currency} onChange={handleChange} required />
      <button type="submit">Create Payment Intent</button>
      {clientSecret && <div>Client Secret: {clientSecret}</div>}
      {message && <div>{message}</div>}
    </form>
  );
};

export default PaymentForm;
