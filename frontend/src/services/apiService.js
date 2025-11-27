import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000';

export const register = (data) => axios.post(`${API_URL}/auth/register`, data);
export const login = (data) => axios.post(`${API_URL}/auth/login`, data);
export const getCreators = () => axios.get(`${API_URL}/creators`);
export const subscribe = (data) => axios.post(`${API_URL}/subscriptions`, data);
export const createPaymentIntent = (data, token) => axios.post(`${API_URL}/payments/create-payment-intent`, data, { headers: { Authorization: `Bearer ${token}` } });
