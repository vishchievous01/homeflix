import { useState } from 'react';
import { login, signup } from '../api';

export default function Login({ onLogin }) {
  const [isSignup, setIsSignup] = useState(false);
  const [form, setForm] = useState({ username: '', password: '', email: '' });
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      if (isSignup) {
        await signup(form);
      }
      const res = await login({ username: form.username, password: form.password });
      localStorage.setItem('access', res.data.access);
      localStorage.setItem('refresh', res.data.refresh);
      onLogin();
    } catch (err) {
      setError(err.response?.data?.detail || 'Something went wrong');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#141414]">
      <form onSubmit={handleSubmit} className="bg-black/70 p-10 rounded w-full max-w-sm">
        <h1 className="text-3xl font-bold text-red-600 mb-6">HomeFlix</h1>
        <input
          placeholder="Username"
          value={form.username}
          onChange={(e) => setForm({ ...form, username: e.target.value })}
          className="w-full p-3 mb-3 bg-gray-800 rounded text-white"
        />
        {isSignup && (
          <input
            placeholder="Email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full p-3 mb-3 bg-gray-800 rounded text-white"
          />
        )}
        <input
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          className="w-full p-3 mb-4 bg-gray-800 rounded text-white"
        />
        {error && <p className="text-red-500 text-sm mb-3">{error}</p>}
        <button className="w-full bg-red-600 py-3 rounded font-semibold mb-3">
          {isSignup ? 'Sign Up' : 'Login'}
        </button>
        <p
          className="text-gray-400 text-sm cursor-pointer"
          onClick={() => setIsSignup(!isSignup)}
        >
          {isSignup ? 'Already have an account? Login' : "New here? Sign up"}
        </p>
      </form>
    </div>
  );
}