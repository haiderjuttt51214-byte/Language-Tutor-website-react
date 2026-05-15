import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom';
import Services from './pages/Services/page';
import Login from './pages/Login/page';
import Signup from './pages/Signup/page';
import Dashboard from './pages/Dashboard/page';
import Contact from './pages/Contact/page';
import Navbar from './components/Navbar/page';
import Footer from './components/Footer/page';

function Home() {
  const navigate = useNavigate();

  return (
    <>
      <Navbar />

      <section className="hero">
        <p className="section-label">🌍 Trusted by 50,000+ Students Worldwide</p>
        <h1>Master Any Language<br />with Expert Tutors</h1>
        <p>Live one-on-one lessons, flexible scheduling, and proven techniques to help you speak confidently in weeks — not years.</p>
        <div className="hero-buttons">
          <button onClick={() => navigate('/signup')}>Start Learning Free</button>
          <button className="btn-outline" onClick={() => navigate('/services')}>Explore Courses</button>
        </div>
      </section>

      <div className="stats-bar">
        <div className="stat-item"><strong>50,000+</strong><span>Happy Students</span></div>
        <div className="stat-item"><strong>120+</strong><span>Expert Tutors</span></div>
        <div className="stat-item"><strong>8</strong><span>Languages Offered</span></div>
        <div className="stat-item"><strong>98%</strong><span>Satisfaction Rate</span></div>
      </div>

      <div className="section-wrap">
        <p className="section-label">What We Teach</p>
        <h2 className="section-title">Choose Your Language</h2>
        <p className="section-sub">From beginner to advanced — structured courses taught by native-speaking instructors.</p>
      </div>

      <section className="container">
        <div>
          <img src="/images/pic1.png" alt="Language Learning" />
          <h3>Language Learning</h3>
          <p>Multi-language programmes tailored to your pace and goals.</p>
          <button onClick={() => navigate('/services')}>Learn More</button>
        </div>
        <div>
          <img src="/images/pic2.png" alt="English" />
          <h3>🇬🇧 English</h3>
          <p>Improve grammar, vocabulary, and conversational fluency.</p>
          <button onClick={() => navigate('/services')}>Learn More</button>
        </div>
        <div>
          <img src="/images/pic3.png" alt="Arabic" />
          <h3>🇸🇦 Arabic</h3>
          <p>Learn Modern Standard Arabic and Quranic reading skills.</p>
          <button onClick={() => navigate('/services')}>Learn More</button>
        </div>
        <div>
          <img src="/images/pic4.png" alt="Chinese" />
          <h3>🇨🇳 Mandarin</h3>
          <p>Master tones, characters, and everyday Mandarin conversation.</p>
          <button onClick={() => navigate('/services')}>Learn More</button>
        </div>
      </section>

      <div className="section-wrap">
        <p className="section-label">Simple Process</p>
        <h2 className="section-title">How It Works</h2>
        <p className="section-sub">Get started in minutes — three easy steps to your first lesson.</p>
      </div>

      <div className="steps-grid">
        <div className="step-card">
          <div className="step-number">1</div>
          <h3>Create an Account</h3>
          <p>Sign up for free. No credit card required to get started.</p>
        </div>
        <div className="step-card">
          <div className="step-number">2</div>
          <h3>Pick a Course</h3>
          <p>Browse our language courses and choose the one that fits your level.</p>
        </div>
        <div className="step-card">
          <div className="step-number">3</div>
          <h3>Start Learning</h3>
          <p>Book live sessions, complete lessons, and track your progress daily.</p>
        </div>
      </div>

      <div className="section-wrap">
        <p className="section-label">Our Experts</p>
        <h2 className="section-title">Meet Your Tutors</h2>
        <p className="section-sub">All tutors are certified, experienced, and passionate about teaching.</p>
      </div>

      <div className="tutors-grid">
        <div className="tutor-card">
          <div className="tutor-avatar">MS</div>
          <p className="tutor-name">Ms. Sara Al-Farsi</p>
          <p className="tutor-lang">🇬🇧 English — Advanced</p>
          <p className="tutor-rating">⭐⭐⭐⭐⭐ &nbsp; 4.9 · 320 reviews</p>
        </div>
        <div className="tutor-card">
          <div className="tutor-avatar">MK</div>
          <p className="tutor-name">Mr. Khalid Hassan</p>
          <p className="tutor-lang">🇸🇦 Arabic — All Levels</p>
          <p className="tutor-rating">⭐⭐⭐⭐⭐ &nbsp; 4.8 · 280 reviews</p>
        </div>
        <div className="tutor-card">
          <div className="tutor-avatar">ML</div>
          <p className="tutor-name">Ms. Li Wei</p>
          <p className="tutor-lang">🇨🇳 Mandarin — Beginner</p>
          <p className="tutor-rating">⭐⭐⭐⭐⭐ &nbsp; 4.9 · 195 reviews</p>
        </div>
        <div className="tutor-card">
          <div className="tutor-avatar">MP</div>
          <p className="tutor-name">Mr. Pierre Dupont</p>
          <p className="tutor-lang">🇫🇷 French — All Levels</p>
          <p className="tutor-rating">⭐⭐⭐⭐⭐ &nbsp; 4.7 · 210 reviews</p>
        </div>
      </div>

      <div className="section-wrap">
        <p className="section-label">Student Stories</p>
        <h2 className="section-title">What Our Students Say</h2>
        <p className="section-sub">Real results from real learners around the world.</p>
      </div>

      <div className="testimonials-grid">
        <div className="testimonial-card">
          <span className="testimonial-quote">"</span>
          <p className="testimonial-text">I went from zero to conversational Arabic in just 3 months. The tutors are incredibly patient and structured.</p>
          <div className="testimonial-author">
            <div className="author-avatar">AK</div>
            <div>
              <p className="author-name">Ahmed K.</p>
              <p className="author-course">Arabic — Intermediate</p>
            </div>
          </div>
        </div>
        <div className="testimonial-card">
          <span className="testimonial-quote">"</span>
          <p className="testimonial-text">The English course completely transformed how I write and speak at work. Highly recommended for professionals.</p>
          <div className="testimonial-author">
            <div className="author-avatar">FR</div>
            <div>
              <p className="author-name">Fatima R.</p>
              <p className="author-course">English — Advanced</p>
            </div>
          </div>
        </div>
        <div className="testimonial-card">
          <span className="testimonial-quote">"</span>
          <p className="testimonial-text">Ms. Li made Mandarin so approachable. The live sessions feel personal and progress tracking keeps me motivated.</p>
          <div className="testimonial-author">
            <div className="author-avatar">OS</div>
            <div>
              <p className="author-name">Omar S.</p>
              <p className="author-course">Mandarin — Beginner</p>
            </div>
          </div>
        </div>
      </div>

      <div className="cta-banner">
        <h2>Ready to Start Your Journey?</h2>
        <p>Join 50,000+ students already learning with Language Tutor. Sign up free today.</p>
        <button onClick={() => navigate('/signup')}>Create Free Account</button>
      </div>

      <Footer />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </BrowserRouter>
  );
}
