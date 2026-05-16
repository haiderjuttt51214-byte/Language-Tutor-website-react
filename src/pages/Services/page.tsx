import Navbar from '../../components/Navbar/page';
import Footer from '../../components/Footer/page';

const courses = [
  { icon: '🇬🇧', title: 'English',          desc: 'Grammar, vocabulary, speaking confidence and professional writing — all levels.' },
  { icon: '🇸🇦', title: 'Arabic',            desc: 'Modern Standard Arabic, Quranic reading, and everyday conversational skills.' },
  { icon: '🇨🇳', title: 'Mandarin Chinese',  desc: 'Tones, characters, Pinyin and everyday Mandarin conversation from scratch.' },
  { icon: '🇫🇷', title: 'French',            desc: 'Pronunciation, travel phrases, grammar fundamentals and fluency building.' },
  { icon: '🇪🇸', title: 'Spanish',           desc: 'Latin American and European Spanish — speaking, reading and writing skills.' },
  { icon: '🇩🇪', title: 'German',            desc: 'Structured German learning from A1 beginner to B2 professional level.' },
];

const plans = [
  { name: 'Starter', price: '$29', sessions: '4 sessions/mo', highlight: false },
  { name: 'Pro',     price: '$49', sessions: '8 sessions/mo', highlight: true,  badge: 'Most Popular' },
  { name: 'Elite',   price: '$89', sessions: 'Unlimited',     highlight: false },
];

export default function Services() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-gray-900 transition-colors duration-300">
      <Navbar />

      {/* Hero */}
      <section className="bg-page-hero-grad py-20 px-6 text-center">
        <h1 className="text-5xl font-extrabold text-blue-800 dark:text-white mb-4 leading-tight max-md:text-4xl">
          Our Courses
        </h1>
        <p className="text-slate-400 dark:text-slate-300 max-w-lg mx-auto text-[17px]">
          Expert-led, structured programmes for every skill level — beginner to advanced.
        </p>
      </section>

      {/* Course Cards */}
      <div className="flex flex-wrap justify-center gap-7 px-12 pb-20 pt-12 max-md:px-4 max-md:pb-16">
        {courses.map(({ icon, title, desc }) => (
          <div
            key={title}
            className="w-[280px] bg-white dark:bg-gray-800 rounded-2xl p-9 text-center shadow-sm border border-slate-200 dark:border-gray-700 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:border-blue-100"
          >
            <span className="text-5xl block mb-4">{icon}</span>
            <h3 className="text-xl font-bold text-blue-800 dark:text-sky-300 mb-2">{title}</h3>
            <p className="text-slate-600 dark:text-slate-300 text-base">{desc}</p>
          </div>
        ))}
      </div>

      {/* Pricing */}
      <section className="py-16 px-6 bg-indigo-50 dark:bg-gray-800">
        <div className="max-w-4xl mx-auto text-center mb-12">
          <p className="text-xs font-bold tracking-widest uppercase text-blue-600 dark:text-sky-400 mb-2">Pricing</p>
          <h2 className="text-3xl font-extrabold text-blue-800 dark:text-white mb-3">Simple, Transparent Plans</h2>
          <p className="text-slate-500 dark:text-slate-300 text-sm">No hidden fees. Cancel anytime.</p>
        </div>
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map(p => (
            <div
              key={p.name}
              className={`bg-white dark:bg-gray-700 rounded-2xl p-9 shadow-sm border-2 text-center relative transition-all duration-300 hover:-translate-y-2 hover:shadow-xl ${
                p.highlight
                  ? 'border-blue-500 ring-2 ring-blue-400'
                  : 'border-slate-200 dark:border-gray-600'
              }`}
            >
              {p.badge && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-blue-600 text-white text-xs font-bold px-4 py-1 rounded-full">
                  {p.badge}
                </span>
              )}
              <h3 className="text-xl font-bold text-blue-800 dark:text-white mb-2">{p.name}</h3>
              <p className="text-4xl font-extrabold text-blue-700 dark:text-sky-300 mb-1">
                {p.price}<span className="text-sm font-normal text-slate-400">/mo</span>
              </p>
              <p className="text-sm text-slate-500 dark:text-slate-300 mb-6">{p.sessions}</p>
              <button className="w-full bg-blue-600 hover:bg-blue-800 text-white font-bold py-3 rounded-xl transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg text-sm cursor-pointer border-0">
                Get Started
              </button>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}
