import { useState } from 'react';
import { authAPI } from '../services/api';
import type { User } from '../types';
import './Login.css';

interface LoginProps {
  onLogin: (user: User) => void;
}

export default function Login({ onLogin }: LoginProps) {
  const [isRegister, setIsRegister] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      if (isRegister) {
        const response = await authAPI.register({ email, password, fullName });
        if (response.data.success) {
          onLogin(response.data.user);
        }
      } else {
        const response = await authAPI.login({ email, password });
        if (response.data.success) {
          onLogin(response.data.user);
        }
      }
    } catch (error: any) {
      alert(error.response?.data?.message || 'Giriş başarısız!');
    }
  };

  const handleDemoLogin = async (role: 'admin' | 'customer') => {
    const credentials =
      role === 'admin'
        ? { email: 'admin@test.com', password: 'admin123' }
        : { email: 'customer@test.com', password: 'customer123' };

    setEmail(credentials.email);
    setPassword(credentials.password);

    try {
      const response = await authAPI.login(credentials);
      if (response.data.success) {
        onLogin(response.data.user);
      }
    } catch (error) {
      alert('Demo giriş başarısız!');
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <span className="logo">🧴</span>
          <h1>Parfüm Mağazası</h1>
          <p>{isRegister ? 'Hesap Oluştur' : 'Giriş Yap'}</p>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          {isRegister && (
            <div className="form-group">
              <label>Ad Soyad</label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Ad Soyad"
                required
              />
            </div>
          )}

          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="email@example.com"
              required
            />
          </div>

          <div className="form-group">
            <label>Şifre</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
            />
          </div>

          <button type="submit" className="btn-login">
            {isRegister ? 'Kayıt Ol' : 'Giriş Yap'}
          </button>
        </form>

        <div className="toggle-form">
          <button onClick={() => setIsRegister(!isRegister)} className="toggle-btn">
            {isRegister
              ? 'Zaten hesabın var mı? Giriş Yap'
              : 'Hesabın yok mu? Kayıt Ol'}
          </button>
        </div>

        <div className="demo-section">
          <p className="demo-label">Hızlı Test Girişi</p>
          <div className="demo-buttons">
            <button onClick={() => handleDemoLogin('admin')} className="demo-btn admin">
              👨‍💼 Admin
            </button>
            <button onClick={() => handleDemoLogin('customer')} className="demo-btn customer">
              👤 Müşteri
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}