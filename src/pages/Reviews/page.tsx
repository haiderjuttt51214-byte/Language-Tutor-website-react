import { useState } from 'react';
import Navbar from '../../components/Navbar/page';
import Footer from '../../components/Footer/page';

const reviews = [
  { name: 'Ahmed K.', course: 'Arabic — Intermediate', rating: 5, avatar: 'AK', color: 'from-blue-600 to-sky-400', date: 'May 2026', text: 'I went from zero to conversational Arabic in just 3 months. The tutors are incredibly patient and structured.' },
  { name: 'Fatima R.', course: 'English — Advanced', rating: 5, avatar: 'FR', color: 'from-rose-500 to-pink-400', date: 'Apr 2026', text: 'The English course completely transformed how I write and speak at work. Highly recommended for professionals.' },
  { name: 'Omar S.', course: 'Mandarin — Beginner', rating: 5, avatar: 'OS', color: 'from-emerald-500 to-teal-400', date: 'Apr 2026', text: 'Ms. Li made Mandarin so approachable. The live sessions feel personal and the progress tracking keeps me motivated.' },
  { name: 'Sofia M.', course: 'Spanish — Beginner', rating: 4, avatar: 'SM', color: 'from-amber-500 to-yellow-400', date: 'Mar 2026', text: 'Great content and wonderful tutors. I would love even more scheduling flexibility, but overall an excellent experience.' },
  { name: 'James L.', course: 'French — All Levels', rating: 5, avatar: 'JL', color: 'from-violet-600 to-purple-400', date: 'Mar 2026', text: 'Pierre is an exceptional tutor. His Parisian accent and cultural insights make learning French genuinely exciting.' },
  { name: 'Nour A.', course: 'Arabic — Beginner', rating: 5, avatar: 'NA', color: 'from-cyan-600 to-blue-400', date: 'Feb 2026', text: 'Started Quranic reading from scratch and now I can read full verses fluently. The structured approach is perfect.' },
];

const filterOptions = ['All', 'English', 'Arabic', 'Mandarin', 'French', 'Spanish'];

export default function Reviews() {
  const [filter, setFilter] = useState('All');
  const [submitted, setSubmitted] = useState(false);
  const filtered = filter === 'All' ? reviews : reviews.filter(r => r.course.includes(filter));
  const avg = (reviews.reduce((a, r) => a + r.rating, 0) / reviews.length).toFixed(1);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3500);
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-gray-900 transition-colors duration-300">
      <Navbar />

      <section className="bg-page-hero-grad py-20 px-6 text-center">
        <p className="text-xs font-bold tracking-widest uppercase text-blue-600 dark:text-sky-400 mb-3">Student Stories</p>
        <h1 className="text-5xl font-extrabold text-blue-800 dark:text-white mb-5 max-md:text-4xl">What Our Students Say</h1>
        <p className="text-lg text-slate-600 dark:text-slate-300 max-w-xl mx-auto">Real results from real learners around the world. Over 12,000 verified reviews.</p>
      </section>

      <div className="bg-stats-grad py-10 px-6">
        <div className="max-w-4xl mx-auto grid grid-cols-3 gap-6 text-center text-white">
          {[[ avg, 'Average Rating'],['12K+','Total Reviews'],['98%','Would Recommend']].map(([v,l])=>(
            <div key={l}><p className="text-5xl font-extrabold">{v}</p><p className="text-sm text-white/70 mt-1">{l}</p></div>
          ))}
        </div>
      </div>

      <div className="bg-white dark:bg-gray-900 py-6 px-6 border-b border-slate-100 dark:border-gray-700">
        <div className="max-w-6xl mx-auto flex flex-wrap gap-3 justify-center">
          {filterOptions.map(opt => (
            <button key={opt} onClick={() => setFilter(opt)}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${filter===opt ? 'bg-blue-600 text-white shadow-md' : 'bg-slate-100 dark:bg-gray-700 text-slate-600 dark:text-slate-200 hover:bg-blue-50 dark:hover:bg-gray-600'}`}>
              {opt}
            </button>
          ))}
        </div>
      </div>

      <section className="py-16 px-6 bg-indigo-50 dark:bg-gray-800">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filtered.map(r => (
            <div key={r.name} className="bg-white dark:bg-gray-700 rounded-3xl p-7 shadow-sm border border-slate-100 dark:border-gray-600 hover:-translate-y-1 hover:shadow-lg transition-all duration-300">
              <div className="flex items-center gap-3 mb-4">
                <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${r.color} flex items-center justify-center text-white font-bold text-sm flex-shrink-0`}>{r.avatar}</div>
                <div>
                  <p className="font-bold text-slate-800 dark:text-white text-sm">{r.name}</p>
                  <p className="text-xs text-blue-600 dark:text-sky-400 font-semibold">{r.course}</p>
                </div>
                <span className="ml-auto text-xs text-slate-400 flex-shrink-0">{r.date}</span>
              </div>
              <div className="flex gap-0.5 mb-4">
                {Array.from({length:5}).map((_,i)=>(
                  <span key={i} className={`text-lg ${i<r.rating?'text-amber-400':'text-slate-200 dark:text-gray-600'}`}>★</span>
                ))}
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed italic">"{r.text}"</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-16 px-6 bg-white dark:bg-gray-900">
        <div className="max-w-xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-extrabold text-blue-900 dark:text-white">Leave a Review</h2>
            <p className="text-slate-500 dark:text-slate-300 text-sm mt-2">Share your experience to help other learners.</p>
          </div>
          {submitted && (
            <div className="mb-6 bg-green-50 dark:bg-green-900/30 border border-green-200 dark:border-green-700 text-green-700 dark:text-green-300 rounded-xl px-5 py-3 text-sm font-medium text-center">
              ✅ Thank you! Your review has been submitted.
            </div>
          )}
          <form onSubmit={handleSubmit} className="bg-indigo-50 dark:bg-gray-800 rounded-3xl p-8 shadow-sm border border-slate-100 dark:border-gray-700 flex flex-col gap-5">
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-semibold text-slate-700 dark:text-slate-200">Your Name</label>
              <input type="text" required placeholder="Full name" className="w-full bg-white dark:bg-gray-700 border border-slate-200 dark:border-gray-600 rounded-xl px-4 py-3 text-sm text-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-blue-400 transition" />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-semibold text-slate-700 dark:text-slate-200">Course</label>
              <select className="w-full bg-white dark:bg-gray-700 border border-slate-200 dark:border-gray-600 rounded-xl px-4 py-3 text-sm text-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-blue-400 transition">
                <option>Select your course...</option>
                <option>English — Advanced</option>
                <option>Arabic — Intermediate</option>
                <option>Mandarin — Beginner</option>
                <option>French — All Levels</option>
              </select>
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-semibold text-slate-700 dark:text-slate-200">Your Review</label>
              <textarea required rows={4} placeholder="Write your experience..." className="w-full bg-white dark:bg-gray-700 border border-slate-200 dark:border-gray-600 rounded-xl px-4 py-3 text-sm text-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-blue-400 transition resize-none" />
            </div>
            <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg">
              Submit Review
            </button>
          </form>
        </div>
      </section>

      <Footer />
    </div>
  );
}
