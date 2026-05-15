import { useNavigate } from 'react-router-dom';
import Navbar from '../../components/Navbar/page';
import Footer from '../../components/Footer/page';

export default function Signup() {
  const navigate = useNavigate();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    navigate('/dashboard');
  }

  return (
    <>
      <Navbar />

      <section className="page-hero">
        <h1>Create Your Account</h1>
        <p>Join 50,000+ students and start speaking a new language today. It is free.</p>
      </section>

      <div className="form-wrap">
        <form onSubmit={handleSubmit}>
          <div>
            <label htmlFor="name">Full Name</label>
            <input type="text" id="name" placeholder="Your full name" />
          </div>
          <div>
            <label htmlFor="email">Email Address</label>
            <input type="email" id="email" placeholder="you@example.com" />
          </div>
          <div>
            <label htmlFor="language">Choose a Language</label>
            <select id="language">
              <option value="">Select a language...</option>
              <option>English</option>
              <option>Arabic</option>
              <option>Mandarin Chinese</option>
              <option>French</option>
            </select>
          </div>
          <div>
            <label htmlFor="password">Password</label>
            <input type="password" id="password" placeholder="Create a strong password" />
          </div>
          <button type="submit">Create Free Account</button>
        </form>
      </div>

      <Footer />
    </>
  );
}
