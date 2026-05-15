import Navbar from '../../components/Navbar/page';
import Footer from '../../components/Footer/page';

export default function Contact() {
  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    alert('Message sent successfully!');
  }

  return (
    <>
      <Navbar />

      <section className="page-hero">
        <h1>Get In Touch</h1>
        <p>Have questions? Our team is happy to help you choose the right course.</p>
      </section>

      <div className="form-wrap">
        <form onSubmit={handleSubmit}>
          <div>
            <label htmlFor="name">Your Name</label>
            <input type="text" id="name" placeholder="Full name" />
          </div>
          <div>
            <label htmlFor="email">Email Address</label>
            <input type="email" id="email" placeholder="you@example.com" />
          </div>
          <div>
            <label htmlFor="subject">Subject</label>
            <select id="subject">
              <option value="">Select a topic...</option>
              <option>Course Enquiry</option>
              <option>Tutor Availability</option>
              <option>Billing &amp; Payments</option>
              <option>Technical Support</option>
              <option>Other</option>
            </select>
          </div>
          <div>
            <label htmlFor="message">Message</label>
            <textarea id="message" rows={5} placeholder="Write your message here..." />
          </div>
          <button type="submit">Send Message</button>
        </form>
      </div>

      <Footer />
    </>
  );
}
