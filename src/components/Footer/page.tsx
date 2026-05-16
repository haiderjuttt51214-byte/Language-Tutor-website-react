import { NavLink } from 'react-router-dom';

const quickLinks = [
  { to: '/',          label: 'Home' },
  { to: '/services',  label: 'Services' },
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/about',     label: 'About' },
  { to: '/reviews',   label: 'Reviews' },
  { to: '/cart',      label: 'Cart' },
  { to: '/contact',   label: 'Contact' },
];

const socials = [
  { label: 'Facebook',  icon: '📘' },
  { label: 'Twitter',   icon: '🐦' },
  { label: 'Instagram', icon: '📸' },
  { label: 'LinkedIn',  icon: '💼' },
];

export default function Footer() {
  return (
    <footer className="bg-footer-grad py-14 px-12 max-md:px-5">
      <div className="max-w-[1360px] mx-auto grid grid-cols-1 md:grid-cols-4 gap-10 mb-10">

        {/* Brand */}
        <div>
          <h3 className="text-xl font-extrabold text-white mb-3">🌐 Language Tutor</h3>
          <p className="text-white/60 text-sm leading-relaxed">
            Empowering 50,000+ students worldwide to master new languages through expert-led, flexible online lessons.
          </p>
          <div className="flex gap-3 mt-5">
            {socials.map(s => (
              <a
                key={s.label}
                href="#"
                title={s.label}
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-sky-500 flex items-center justify-center text-base transition-all duration-200"
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-sm font-bold uppercase tracking-widest text-sky-400 mb-4">Quick Links</h4>
          <ul className="flex flex-col gap-2">
            {quickLinks.map(({ to, label }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  className="text-white/65 hover:text-sky-300 text-sm transition-colors duration-150"
                >
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>

        {/* Languages */}
        <div>
          <h4 className="text-sm font-bold uppercase tracking-widest text-sky-400 mb-4">Languages</h4>
          <ul className="flex flex-col gap-2 text-sm text-white/65">
            <li>🇬🇧 English — All Levels</li>
            <li>🇸🇦 Arabic — MSA &amp; Quranic</li>
            <li>🇨🇳 Mandarin — Beginner+</li>
            <li>🇫🇷 French — All Levels</li>
            <li>🇪🇸 Spanish — All Levels</li>
            <li>🇩🇪 German — A1 to B2</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-sm font-bold uppercase tracking-widest text-sky-400 mb-4">Contact Us</h4>
          <ul className="flex flex-col gap-3 text-sm text-white/65">
            <li className="flex items-start gap-2">
              <span>📍</span>
              <span>123 Education Ave, Knowledge City, KW 45001</span>
            </li>
            <li className="flex items-center gap-2">
              <span>📞</span>
              <a href="tel:+15551234567" className="hover:text-sky-300 transition-colors">+1 (555) 123-4567</a>
            </li>
            <li className="flex items-center gap-2">
              <span>✉️</span>
              <a href="mailto:hello@languagetutor.com" className="hover:text-sky-300 transition-colors">hello@languagetutor.com</a>
            </li>
            <li className="flex items-center gap-2">
              <span>🕐</span>
              <span>Mon – Fri: 9 AM – 8 PM</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-[1360px] mx-auto pt-6 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-2 text-xs text-white/40">
        <p>© 2026 Language Tutor Website — All Rights Reserved</p>
        <div className="flex gap-4">
          <a href="#" className="hover:text-sky-400 transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-sky-400 transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-sky-400 transition-colors">Cookie Policy</a>
        </div>
      </div>
    </footer>
  );
}
