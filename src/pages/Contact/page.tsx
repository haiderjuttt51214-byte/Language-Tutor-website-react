import Navbar from '../../components/Navbar/page';
import Footer from '../../components/Footer/page';

const inp = 'w-full px-4 py-3 border border-slate-200 dark:border-gray-600 rounded-xl outline-none transition-all duration-300 text-sm text-slate-900 dark:text-white bg-slate-50 dark:bg-gray-700 focus:border-blue-600 focus:bg-white dark:focus:bg-gray-600 focus:shadow-[0_0_0_4px_rgba(37,99,235,0.10)]';
const lbl = 'block mb-2 font-semibold text-sm text-slate-900 dark:text-slate-200';

export default function Contact() {
  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    alert('Message sent successfully!');
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-gray-900 transition-colors duration-300">
      <Navbar />

      {/* Hero */}
      <section className="bg-page-hero-grad py-20 px-6 text-center">
        <h1 className="text-5xl font-extrabold text-blue-800 dark:text-white mb-4 leading-tight max-md:text-4xl">Get In Touch</h1>
        <p className="text-slate-400 dark:text-slate-300 max-w-lg mx-auto text-[17px]">Have questions? Our team is happy to help you choose the right course.</p>
      </section>

      <div className="py-12 px-6 pb-20">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">

          {/* Info cards */}
          <div className="flex flex-col gap-5">
            {[
              { icon: '📍', title: 'Address', text: '123 Education Ave, Knowledge City, KW 45001' },
              { icon: '📞', title: 'Phone',   text: '+1 (555) 123-4567' },
              { icon: '✉️', title: 'Email',   text: 'hello@languagetutor.com' },
              { icon: '🕐', title: 'Hours',   text: 'Mon – Fri: 9 AM – 8 PM' },
            ].map(item => (
              <div key={item.title} className="bg-white dark:bg-gray-800 rounded-2xl p-5 shadow-sm border border-slate-200 dark:border-gray-700 flex items-start gap-4">
                <span className="text-2xl flex-shrink-0">{item.icon}</span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-sky-400 mb-0.5">{item.title}</p>
                  <p className="text-sm text-slate-600 dark:text-slate-300">{item.text}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Form */}
          <div className="md:col-span-2 bg-white dark:bg-gray-800 rounded-2xl p-9 shadow-md border border-slate-200 dark:border-gray-700">
            <h2 className="text-xl font-bold text-blue-800 dark:text-white mb-6">Send Us a Message</h2>
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="contact-name"  className={lbl}>Your Name</label>
                  <input id="contact-name"  type="text"  placeholder="Full name"        className={inp} />
                </div>
                <div>
                  <label htmlFor="contact-email" className={lbl}>Email Address</label>
                  <input id="contact-email" type="email" placeholder="you@example.com" className={inp} />
                </div>
              </div>
              <div>
                <label htmlFor="contact-subject" className={lbl}>Subject</label>
                <select id="contact-subject" className={inp}>
                  <option value="">Select a topic...</option>
                  <option>Course Enquiry</option>
                  <option>Tutor Availability</option>
                  <option>Billing &amp; Payments</option>
                  <option>Technical Support</option>
                  <option>Other</option>
                </select>
              </div>
              <div>
                <label htmlFor="contact-message" className={lbl}>Message</label>
                <textarea id="contact-message" rows={5} placeholder="Write your message here..." className={`${inp} resize-none`} />
              </div>
              <button
                type="submit"
                className="w-full px-7 py-3 rounded-xl bg-blue-600 text-white font-semibold text-sm cursor-pointer transition-all duration-300 hover:bg-blue-800 hover:-translate-y-0.5 hover:shadow-lg border-0"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
