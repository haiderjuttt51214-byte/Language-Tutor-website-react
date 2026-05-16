import Navbar from '../../components/Navbar/page';
import Footer from '../../components/Footer/page';

const teamMembers = [
  {
    name: 'Dr. Amina Yusuf',
    role: 'Founder & CEO',
    initials: 'AY',
    bio: 'Linguist with 15+ years in language education. PhD in Applied Linguistics from Cambridge.',
    color: 'from-blue-600 to-sky-400',
  },
  {
    name: 'Mr. Hassan Al-Rashid',
    role: 'Head of Curriculum',
    initials: 'HR',
    bio: 'Curriculum designer specialising in multilingual learning frameworks and adaptive teaching.',
    color: 'from-indigo-600 to-violet-400',
  },
  {
    name: 'Ms. Clara Chen',
    role: 'Lead Mandarin Tutor',
    initials: 'CC',
    bio: 'Native Mandarin speaker, TEFL certified. Over 2,000 hours of live instruction delivered.',
    color: 'from-rose-500 to-pink-400',
  },
  {
    name: 'Mr. Pierre Moreau',
    role: 'French Language Expert',
    initials: 'PM',
    bio: 'Parisian-born educator, passionate about French culture and conversational fluency.',
    color: 'from-emerald-600 to-teal-400',
  },
  {
    name: 'Ms. Sofia García',
    role: 'Spanish Programme Lead',
    initials: 'SG',
    bio: 'From Barcelona, Sofia brings vibrant Latin and European Spanish instruction to our students.',
    color: 'from-amber-600 to-yellow-400',
  },
  {
    name: 'Mr. Omar Malik',
    role: 'Technology Director',
    initials: 'OM',
    bio: 'Full-stack engineer who built the Language Tutor platform from the ground up.',
    color: 'from-cyan-600 to-blue-400',
  },
];

export default function About() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-gray-900 transition-colors duration-300">
      <Navbar />

      {/* Hero */}
      <section className="bg-page-hero-grad py-20 px-6 text-center">
        <p className="text-xs font-bold tracking-widest uppercase text-blue-600 dark:text-sky-400 mb-3">
          Who We Are
        </p>
        <h1 className="text-5xl font-extrabold text-blue-800 dark:text-white mb-5 leading-tight max-md:text-4xl">
          About Language Tutor
        </h1>
        <p className="text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
          We are a passionate team of linguists, educators, and technologists dedicated to
          making language learning accessible, effective, and enjoyable for everyone.
        </p>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 px-6 bg-white dark:bg-gray-900">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Mission */}
          <div className="rounded-3xl p-10 bg-gradient-to-br from-blue-600 to-blue-800 text-white shadow-xl">
            <div className="text-5xl mb-5">🎯</div>
            <h2 className="text-2xl font-bold mb-4">Our Mission</h2>
            <p className="text-white/80 leading-relaxed text-sm">
              To democratise world-class language education by connecting ambitious learners
              with expert, native-speaking tutors through live, personalised lessons — removing
              the barriers of geography, cost, and one-size-fits-all learning.
            </p>
          </div>

          {/* Vision */}
          <div className="rounded-3xl p-10 bg-gradient-to-br from-sky-500 to-cyan-600 text-white shadow-xl">
            <div className="text-5xl mb-5">🔭</div>
            <h2 className="text-2xl font-bold mb-4">Our Vision</h2>
            <p className="text-white/80 leading-relaxed text-sm">
              A world where language is never a barrier — where anyone, anywhere, can confidently
              communicate across cultures. We envision a future where 1 million learners speak
              an additional language with fluency and confidence by 2030.
            </p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 px-6 bg-gradient-to-r from-blue-900 to-blue-600">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
          {[
            ['50,000+', 'Happy Students'],
            ['120+', 'Expert Tutors'],
            ['8', 'Languages Offered'],
            ['98%', 'Satisfaction Rate'],
          ].map(([val, label]) => (
            <div key={label}>
              <p className="text-4xl font-extrabold leading-none mb-2">{val}</p>
              <p className="text-sm text-white/70 font-medium tracking-wide">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="py-20 px-6 bg-indigo-50 dark:bg-gray-800">
        <div className="max-w-5xl mx-auto text-center mb-12">
          <p className="text-xs font-bold tracking-widest uppercase text-blue-600 dark:text-sky-400 mb-2">What Drives Us</p>
          <h2 className="text-3xl font-extrabold text-blue-900 dark:text-white">Our Core Values</h2>
        </div>
        <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {[
            { icon: '❤️', title: 'Student-First', desc: 'Every decision we make puts the learner\'s success and wellbeing at the centre.' },
            { icon: '🌍', title: 'Cultural Respect', desc: 'We celebrate the richness of every language and the culture it carries.' },
            { icon: '🚀', title: 'Innovation', desc: 'We continuously improve our platform with the latest in EdTech and pedagogy.' },
            { icon: '🤝', title: 'Inclusivity', desc: 'Language learning is for everyone — we offer plans for every budget.' },
            { icon: '📊', title: 'Data-Driven', desc: 'Progress tracking and adaptive lessons ensure every student moves forward.' },
            { icon: '✅', title: 'Excellence', desc: 'All tutors are certified, vetted, and trained to deliver the highest quality.' },
          ].map(v => (
            <div key={v.title} className="bg-white dark:bg-gray-700 rounded-2xl p-7 shadow-sm border border-slate-100 dark:border-gray-600 hover:-translate-y-1 transition-transform duration-200">
              <div className="text-4xl mb-4">{v.icon}</div>
              <h3 className="text-base font-bold text-blue-800 dark:text-sky-300 mb-2">{v.title}</h3>
              <p className="text-sm text-slate-500 dark:text-slate-300 leading-relaxed">{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 px-6 bg-white dark:bg-gray-900">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-xs font-bold tracking-widest uppercase text-blue-600 dark:text-sky-400 mb-2">The People Behind It</p>
            <h2 className="text-4xl font-extrabold text-blue-900 dark:text-white mb-4">Meet Our Team</h2>
            <p className="text-slate-500 dark:text-slate-300 max-w-xl mx-auto text-sm">
              A diverse group of educators, linguists, and engineers united by a single mission — helping you speak the world.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {teamMembers.map(member => (
              <div
                key={member.name}
                className="bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-md border border-slate-100 dark:border-gray-700 hover:-translate-y-2 hover:shadow-xl transition-all duration-300 flex flex-col items-center text-center"
              >
                {/* Avatar */}
                <div className={`w-20 h-20 rounded-full bg-gradient-to-br ${member.color} flex items-center justify-center text-white text-2xl font-extrabold mb-5 shadow-lg`}>
                  {member.initials}
                </div>
                <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-1">{member.name}</h3>
                <p className="text-xs font-semibold text-blue-600 dark:text-sky-400 uppercase tracking-wider mb-4">{member.role}</p>
                <p className="text-sm text-slate-500 dark:text-slate-300 leading-relaxed">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
