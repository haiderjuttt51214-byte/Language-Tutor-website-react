import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { useTheme } from '../../context/ThemeContext';

const linkCls = ({ isActive }: { isActive: boolean }) =>
  `no-underline font-medium text-sm transition-all duration-300 pb-0.5 border-b-2 ${
    isActive
      ? 'text-white border-sky-400'
      : 'text-white/80 border-transparent hover:text-white hover:border-sky-400'
  }`;

const navLinks = [
  { to: '/',          label: 'Home',      end: true },
  { to: '/services',  label: 'Services' },
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/about',     label: 'About' },
  { to: '/reviews',   label: 'Reviews' },
  { to: '/cart',      label: 'Cart' },
  { to: '/contact',   label: 'Contact' },
  { to: '/profile',   label: 'Profile' },
];

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="bg-nav-grad sticky top-0 z-[1000] shadow-lg">

      {/* ── Desktop + Mobile top bar ── */}
      <div className="flex justify-between items-center px-14 h-[70px] max-md:px-5 max-md:h-auto max-md:py-4">

        {/* Logo */}
        <h2 className="text-2xl font-bold text-white">🌐 Language Tutor</h2>

        {/* Desktop Nav links */}
        <ul className="hidden md:flex gap-9 list-none items-center">
          {navLinks.map(({ to, label, end }) => (
            <li key={to}>
              <NavLink to={to} end={end} className={linkCls}>{label}</NavLink>
            </li>
          ))}
        </ul>

        {/* Desktop Right Actions */}
        <div className="hidden md:flex items-center gap-3">
          <button
            id="theme-toggle"
            onClick={toggleTheme}
            title="Toggle dark/light mode"
            className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/30 flex items-center justify-center text-white transition-all duration-200 border border-white/25 cursor-pointer"
          >
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>
          <NavLink
            to="/login"
            className="text-sm font-bold text-blue-800 bg-white px-5 py-2 rounded-full no-underline transition-all duration-300 hover:bg-sky-400 hover:text-white hover:-translate-y-px"
          >
            Login
          </NavLink>
          <NavLink
            to="/signup"
            className="text-sm font-bold text-white bg-white/20 border border-white/40 px-5 py-2 rounded-full no-underline transition-all duration-300 hover:bg-white hover:text-blue-800 hover:-translate-y-px"
          >
            Get Started
          </NavLink>
        </div>

        {/* Mobile Right Actions */}
        <div className="flex md:hidden items-center gap-3">
          <button
            onClick={toggleTheme}
            className="w-9 h-9 rounded-full bg-white/15 flex items-center justify-center text-white border border-white/25 cursor-pointer"
          >
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-white text-2xl cursor-pointer"
            aria-label="Toggle menu"
          >
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>

      {/* ── Mobile Menu ── */}
      {menuOpen && (
        <div className="md:hidden bg-blue-900 px-6 pb-5 flex flex-col gap-2 border-t border-white/10">
          {navLinks.map(({ to, label, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={() => setMenuOpen(false)}
              className="text-white/80 hover:text-white text-sm font-medium py-2 border-b border-white/10 last:border-0 transition-colors duration-200"
            >
              {label}
            </NavLink>
          ))}
          <div className="flex gap-3 pt-2">
            <NavLink
              to="/login"
              onClick={() => setMenuOpen(false)}
              className="flex-1 text-center text-sm font-bold text-blue-800 bg-white px-4 py-2 rounded-full no-underline hover:bg-sky-400 hover:text-white transition-all duration-200"
            >
              Login
            </NavLink>
            <NavLink
              to="/signup"
              onClick={() => setMenuOpen(false)}
              className="flex-1 text-center text-sm font-bold text-white bg-white/20 border border-white/40 px-4 py-2 rounded-full no-underline hover:bg-white hover:text-blue-800 transition-all duration-200"
            >
              Get Started
            </NavLink>
          </div>
        </div>
      )}
    </nav>
  );
}
