import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import Services  from './pages/Services/page';
import Login     from './pages/Login/page';
import Signup    from './pages/Signup/page';
import Dashboard from './pages/Dashboard/page';
import Contact   from './pages/Contact/page';
import About     from './pages/About/page';
import Reviews   from './pages/Reviews/page';
import Cart      from './pages/Cart/page';
import Profile   from './pages/Profile/page';
import Navbar    from './components/Navbar/page';
import Footer    from './components/Footer/page';

/* ── Reusable Primitives ──────────────────────────────────── */

function SectionHeader({ label, title, sub }: { label: string; title: string; sub: string }) {
  return (
    <div className="py-20 px-12 max-w-[1300px] mx-auto max-md:py-12 max-md:px-5">
      <p className="text-xs font-bold tracking-widest uppercase text-blue-600 dark:text-sky-400 mb-2 text-center">
        {label}
      </p>
      <h2 className="text-4xl font-extrabold text-blue-800 dark:text-white text-center mb-3 max-md:text-2xl">
        {title}
      </h2>
      <p className="text-center text-slate-400 dark:text-slate-300 text-base max-w-lg mx-auto">{sub}</p>
    </div>
  );
}

function PrimaryBtn({ onClick, children }: { onClick?: () => void; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      className="px-7 py-3 rounded-xl bg-blue-600 text-white font-semibold text-sm cursor-pointer transition-all duration-300 hover:bg-blue-800 hover:-translate-y-0.5 hover:shadow-lg border-0"
    >
      {children}
    </button>
  );
}

function OutlineBtn({ onClick, children }: { onClick?: () => void; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      className="px-7 py-3 rounded-xl bg-transparent border-2 border-blue-600 dark:border-sky-400 text-blue-800 dark:text-sky-300 font-semibold text-sm cursor-pointer transition-all duration-300 hover:bg-blue-600 hover:text-white dark:hover:bg-sky-400 dark:hover:text-gray-900"
    >
      {children}
    </button>
  );
}

/* ── Home Page ────────────────────────────────────────────── */

function Home() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-gray-900 transition-colors duration-300">
      <Navbar />

      {/* Hero */}
      <section className="bg-hero-grad min-h-[78vh] flex flex-col justify-center items-center text-center px-6 py-16">
        <p className="text-xs font-bold tracking-widest uppercase text-blue-600 dark:text-sky-400 mb-2 text-center">
          🌍 Trusted by 50,000+ Students Worldwide
        </p>
        <h1 className="text-5xl font-extrabold text-blue-800 dark:text-white mb-4 text-center leading-tight max-md:text-4xl">
          Master Any Language<br />with Expert Tutors
        </h1>
        <p className="max-w-xl text-lg mb-8 text-slate-600 dark:text-slate-300">
          Live one-on-one lessons, flexible scheduling, and proven techniques to help you speak confidently in weeks — not years.
        </p>
        <div className="flex gap-4 flex-wrap justify-center">
          <PrimaryBtn onClick={() => navigate('/signup')}>Start Learning Free</PrimaryBtn>
          <OutlineBtn onClick={() => navigate('/services')}>Explore Courses</OutlineBtn>
        </div>
      </section>

      {/* Stats Bar */}
      <div className="bg-stats-grad flex justify-center gap-16 flex-wrap py-12 px-12 max-md:gap-9 max-md:py-10 max-md:px-5">
        {[
          { val: '50,000+', label: 'Happy Students' },
          { val: '120+',    label: 'Expert Tutors' },
          { val: '8',       label: 'Languages Offered' },
          { val: '98%',     label: 'Satisfaction Rate' },
        ].map(({ val, label }) => (
          <div key={label} className="text-center text-white">
            <strong className="block text-5xl font-extrabold leading-none mb-1">{val}</strong>
            <span className="text-sm text-white/70 font-medium tracking-wide">{label}</span>
          </div>
        ))}
      </div>

      {/* Language Cards */}
      <SectionHeader
        label="What We Teach"
        title="Choose Your Language"
        sub="From beginner to advanced — structured courses taught by native-speaking instructors."
      />
      <section className="flex flex-wrap justify-center gap-7 px-12 pb-20 max-w-[1300px] mx-auto max-md:px-4 max-md:pb-10">
        {[
          { img: '/images/pic1.png', alt: 'Language Learning', title: 'Language Learning', desc: 'Multi-language programmes tailored to your pace and goals.' },
          { img: '/images/pic2.png', alt: 'English',           title: '🇬🇧 English',       desc: 'Improve grammar, vocabulary, and conversational fluency.' },
          { img: '/images/pic3.png', alt: 'Arabic',            title: '🇸🇦 Arabic',         desc: 'Learn Modern Standard Arabic and Quranic reading skills.' },
          { img: '/images/pic4.png', alt: 'Chinese',           title: '🇨🇳 Mandarin',       desc: 'Master tones, characters, and everyday Mandarin conversation.' },
        ].map(({ img, alt, title, desc }) => (
          <div
            key={title}
            className="w-[270px] bg-white dark:bg-gray-800 rounded-2xl p-7 flex flex-col items-center text-center shadow-sm border border-slate-200 dark:border-gray-700 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:border-blue-100 max-md:w-[90%]"
          >
            <img src={img} alt={alt} className="w-full h-[180px] object-cover rounded-xl mb-2" />
            <h3 className="text-xl font-bold text-blue-800 dark:text-sky-300 mb-2">{title}</h3>
            <p className="text-slate-600 dark:text-slate-300 text-base mb-4">{desc}</p>
            <PrimaryBtn onClick={() => navigate('/services')}>Learn More</PrimaryBtn>
          </div>
        ))}
      </section>

      {/* How It Works */}
      <SectionHeader
        label="Simple Process"
        title="How It Works"
        sub="Get started in minutes — three easy steps to your first lesson."
      />
      <div className="flex justify-center gap-8 flex-wrap px-12 pb-20 max-md:px-4 max-md:pb-16">
        {[
          { n: '1', title: 'Create an Account', desc: 'Sign up for free. No credit card required to get started.' },
          { n: '2', title: 'Pick a Course',     desc: 'Browse our language courses and choose the one that fits your level.' },
          { n: '3', title: 'Start Learning',    desc: 'Book live sessions, complete lessons, and track your progress daily.' },
        ].map(({ n, title, desc }) => (
          <div key={n} className="w-[280px] bg-white dark:bg-gray-800 rounded-2xl p-9 text-center shadow-sm border border-slate-200 dark:border-gray-700 transition-all duration-300 hover:shadow-xl hover:-translate-y-1.5">
            <div className="bg-step-num-grad w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-5 text-2xl font-extrabold text-white">
              {n}
            </div>
            <h3 className="text-xl font-bold text-blue-800 dark:text-sky-300 mb-2">{title}</h3>
            <p className="text-slate-600 dark:text-slate-300 text-base">{desc}</p>
          </div>
        ))}
      </div>

      {/* Tutors */}
      <SectionHeader
        label="Our Experts"
        title="Meet Your Tutors"
        sub="All tutors are certified, experienced, and passionate about teaching."
      />
      <div className="flex justify-center gap-7 flex-wrap px-12 pb-20 bg-white dark:bg-gray-900 max-md:px-4 max-md:pb-16">
        {[
          { initials: 'MS', name: 'Ms. Sara Al-Farsi',  lang: '🇬🇧 English — Advanced',  rating: '⭐⭐⭐⭐⭐  4.9 · 320 reviews' },
          { initials: 'MK', name: 'Mr. Khalid Hassan',  lang: '🇸🇦 Arabic — All Levels',  rating: '⭐⭐⭐⭐⭐  4.8 · 280 reviews' },
          { initials: 'ML', name: 'Ms. Li Wei',         lang: '🇨🇳 Mandarin — Beginner',  rating: '⭐⭐⭐⭐⭐  4.9 · 195 reviews' },
          { initials: 'MP', name: 'Mr. Pierre Dupont',  lang: '🇫🇷 French — All Levels',  rating: '⭐⭐⭐⭐⭐  4.7 · 210 reviews' },
        ].map(({ initials, name, lang, rating }) => (
          <div key={initials} className="w-[260px] bg-indigo-50 dark:bg-gray-800 rounded-2xl p-8 text-center shadow-sm border border-slate-200 dark:border-gray-700 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl">
            <div className="bg-avatar-grad w-20 h-20 rounded-full flex items-center justify-center text-3xl font-extrabold text-white mx-auto mb-4 border-4 border-blue-100 dark:border-gray-700">
              {initials}
            </div>
            <p className="text-[17px] font-bold text-slate-900 dark:text-white mb-1">{name}</p>
            <p className="text-[13px] text-blue-600 dark:text-sky-400 font-semibold mb-2">{lang}</p>
            <p className="text-[13px] text-slate-400">{rating}</p>
          </div>
        ))}
      </div>

      {/* Testimonials */}
      <SectionHeader
        label="Student Stories"
        title="What Our Students Say"
        sub="Real results from real learners around the world."
      />
      <div className="flex justify-center gap-7 flex-wrap px-12 pb-20 max-md:px-4 max-md:pb-16">
        {[
          { quote: 'I went from zero to conversational Arabic in just 3 months. The tutors are incredibly patient and structured.', initials: 'AK', name: 'Ahmed K.',  course: 'Arabic — Intermediate' },
          { quote: 'The English course completely transformed how I write and speak at work. Highly recommended for professionals.', initials: 'FR', name: 'Fatima R.', course: 'English — Advanced' },
          { quote: 'Ms. Li made Mandarin so approachable. The live sessions feel personal and progress tracking keeps me motivated.',  initials: 'OS', name: 'Omar S.',  course: 'Mandarin — Beginner' },
        ].map(({ quote, initials, name, course }) => (
          <div key={initials} className="w-[300px] bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-sm border border-slate-200 dark:border-gray-700 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl relative">
            <span className="text-5xl text-blue-100 dark:text-blue-900 font-black leading-none mb-3 block">"</span>
            <p className="text-[15px] text-slate-600 dark:text-slate-300 italic mb-5 leading-relaxed">{quote}</p>
            <div className="flex items-center gap-3">
              <div className="bg-author-grad w-11 h-11 rounded-full flex items-center justify-center text-base font-bold text-white shrink-0">
                {initials}
              </div>
              <div>
                <p className="text-sm font-bold text-slate-900 dark:text-white">{name}</p>
                <p className="text-xs text-slate-400">{course}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* CTA Banner */}
      <div className="bg-cta-grad py-20 px-12 text-center max-md:py-16 max-md:px-5">
        <h2 className="text-4xl font-extrabold text-white mb-3">Ready to Start Your Journey?</h2>
        <p className="text-white/80 text-lg mb-9 max-w-lg mx-auto">
          Join 50,000+ students already learning with Language Tutor. Sign up free today.
        </p>
        <button
          onClick={() => navigate('/signup')}
          className="bg-white text-blue-800 px-10 py-4 text-base font-bold rounded-full border-0 cursor-pointer transition-all duration-300 hover:bg-sky-400 hover:text-white hover:shadow-2xl"
        >
          Create Free Account
        </button>
      </div>

      <Footer />
    </div>
  );
}

/* ── App / Router ─────────────────────────────────────────── */

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/"          element={<Home />} />
          <Route path="/services"  element={<Services />} />
          <Route path="/login"     element={<Login />} />
          <Route path="/signup"    element={<Signup />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/contact"   element={<Contact />} />
          <Route path="/about"     element={<About />} />
          <Route path="/reviews"   element={<Reviews />} />
          <Route path="/cart"      element={<Cart />} />
          <Route path="/profile"   element={<Profile />} />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}
