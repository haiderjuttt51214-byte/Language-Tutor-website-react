import { NavLink } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav>
      <h2>Language Tutor</h2>
      <ul>
        <li><NavLink to="/">Home</NavLink></li>
        <li><NavLink to="/services">Services</NavLink></li>
        <li><NavLink to="/dashboard">Dashboard</NavLink></li>
        <li><NavLink to="/contact">Contact</NavLink></li>
        <li><NavLink to="/login">Login</NavLink></li>
        <li><NavLink to="/signup" className="nav-cta">Get Started</NavLink></li>
      </ul>
    </nav>
  );
}
