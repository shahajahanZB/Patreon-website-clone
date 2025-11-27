import React, { useContext } from 'react';
import LoginForm from '../components/auth/LoginForm';
import { AuthContext } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

const LoginPage = () => {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogin = (token) => {
    login(token);
    navigate('/');
  };

  return <LoginForm onLogin={handleLogin} />;
};

export default LoginPage;
