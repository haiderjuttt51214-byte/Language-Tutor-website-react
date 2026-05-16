import { useState } from 'react';
import { useNavigate, NavLink } from 'react-router-dom';
import Navbar from '../../components/Navbar/page';
import Footer from '../../components/Footer/page';

const inp = 'w-full px-4 py-3 border border-slate-200 dark:border-gray-600 rounded-xl outline-none transition-all duration-300 text-sm text-slate-900 dark:text-white bg-slate-50 dark:bg-gray-700 focus:border-blue-600 focus:bg-white dark:focus:bg-gray-600 focus:shadow-[0_0_0_4px_rgba(37,99,235,0.10)]';
const lbl = 'block mb-2 font-semibold text-sm text-slate-900 dark:text-slate-200';

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail]       = useState('');
  const [password, setPassword] = useState('');
  const [error, setError]       = useState('');

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email || !password) { setError('Please fill in all fields.'); return; }
    const existing = localStorage.getItem('lt_profile');
    if (!existing) {
      const name = email.split('@')[0].replace(/[._]/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
      localStorage.setItem('lt_profile', JSON.stringify({
        name, email, language: '', level: '',
        joined: new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
        bio: '', location: '', phone: '',
      }));
    }
    navigate('/dashboard');
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-gray-900 transition-colors duration-300">
      <Navbar />

      <section className="bg-page-hero-grad py-20 px-6 text-center">
        <h1 className="text-5xl font-extrabold text-blue-800 dark:text-white mb-4 leading-tight max-md:text-4xl">
          Welcome Back
        </h1>
        <p className="text-slate-400 dark:text-slate-300 max-w-lg mx-auto text-[17px]">
          Log in to continue your language learning journey.
        </p>
      </section>

      <div className="py-12 px-6 pb-20">
        <form onSubmit={handleSubmit} className="w-full max-w-[480px] mx-auto bg-white dark:bg-gray-800 p-9 rounded-2xl shadow-md border border-slate-200 dark:border-gray-700">
          {error && (
            <div className="mb-5 bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-700 text-red-600 dark:text-red-300 rounded-xl px-4 py-3 text-sm font-medium">
              ⚠️ {error}
            </div>
          )}
          <div className="mb-5">
            <label htmlFor="login-email" className={lbl}>Email Address</label>
            <input
              id="login-email"
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="you@example.com"
              className={inp}
            />
          </div>
          <div className="mb-5">
            <label htmlFor="login-password" className={lbl}>Password</label>
            <input
              id="login-password"
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="Enter your password"
              className={inp}
            />
          </div>
          <button
            type="submit"
            className="w-full px-7 py-3 rounded-xl bg-blue-600 text-white font-semibold text-sm cursor-pointer transition-all duration-300 hover:bg-blue-800 hover:-translate-y-0.5 hover:shadow-lg border-0"
          >
            Login to Dashboard
          </button>
          <p className="text-center text-xs text-slate-400 dark:text-slate-400 mt-5">
            Don't have an account?{' '}
            <NavLink to="/signup" className="text-blue-600 dark:text-sky-400 font-semibold hover:underline">
              Create one free
            </NavLink>
          </p>
        </form>
      </div>

      <Footer />
    </div>
  );
}
