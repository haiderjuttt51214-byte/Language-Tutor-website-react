import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../../components/Navbar/page';
import Footer from '../../components/Footer/page';

interface UserProfile {
  name: string;
  email: string;
  language: string;
  level: string;
  joined: string;
  bio: string;
  location: string;
  phone: string;
}

const DEFAULT_PROFILE: UserProfile = {
  name: 'Guest User',
  email: '',
  language: '',
  level: '',
  joined: new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
  bio: '',
  location: '',
  phone: '',
};

const LANGUAGES = ['English', 'Arabic', 'Mandarin', 'French', 'Spanish', 'German'];
const LEVELS = ['Beginner', 'Intermediate', 'Advanced'];

export default function Profile() {
  const navigate = useNavigate();

  // Load saved profile or show login prompt
  const savedRaw = localStorage.getItem('lt_profile');
  const savedProfile: UserProfile | null = savedRaw ? JSON.parse(savedRaw) : null;

  const [profile, setProfile] = useState<UserProfile>(savedProfile || DEFAULT_PROFILE);
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState<UserProfile>(profile);
  const [saved, setSaved] = useState(false);

  const isLoggedIn = Boolean(savedProfile?.email);

  function getInitials(name: string) {
    return name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2) || 'U';
  }

  function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setProfile(draft);
    localStorage.setItem('lt_profile', JSON.stringify(draft));
    setEditing(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  }

  const stats = [
    { label: 'Courses Enrolled', value: '3', icon: '📚' },
    { label: 'Hours Learned', value: '47', icon: '⏱️' },
    { label: 'Day Streak', value: '12', icon: '🔥' },
    { label: 'Certificates', value: '1', icon: '🏆' },
  ];

  const recentActivity = [
    { text: 'Completed Lesson 8 — Arabic Grammar', time: 'Today, 10:30 AM', dot: 'bg-green-500' },
    { text: 'Joined English Advanced course', time: 'Yesterday, 3:15 PM', dot: 'bg-blue-500' },
    { text: 'Submitted assignment: Mandarin Tones', time: '2 days ago', dot: 'bg-amber-500' },
  ];

  if (!isLoggedIn) {
    return (
      <>
        <Navbar />
        <section className="min-h-[70vh] flex flex-col items-center justify-center bg-gradient-to-br from-indigo-100 via-blue-50 to-sky-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 px-6 text-center">
          <div className="text-7xl mb-6">🔒</div>
          <h1 className="text-4xl font-extrabold text-blue-900 dark:text-white mb-4">Sign In to View Your Profile</h1>
          <p className="text-slate-600 dark:text-slate-300 text-base max-w-md mb-8">
            Your profile displays your learning progress, enrolled courses, and personal details. Please log in to continue.
          </p>
          <div className="flex gap-4">
            <button
              onClick={() => navigate('/login')}
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-8 py-3 rounded-xl transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-blue-200"
            >
              Login
            </button>
            <button
              onClick={() => navigate('/signup')}
              className="bg-white dark:bg-gray-700 text-blue-700 dark:text-sky-300 font-bold px-8 py-3 rounded-xl border border-blue-200 dark:border-gray-600 hover:bg-blue-50 dark:hover:bg-gray-600 transition-all duration-200"
            >
              Create Account
            </button>
          </div>
        </section>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />

      {/* Profile Hero */}
      <section className="bg-gradient-to-br from-blue-900 via-blue-700 to-sky-500 pt-16 pb-24 px-6 text-center relative">
        <div className="w-28 h-28 rounded-full bg-white/20 border-4 border-white/50 flex items-center justify-center text-white text-4xl font-extrabold mx-auto mb-4 shadow-2xl">
          {getInitials(profile.name)}
        </div>
        <h1 className="text-3xl font-extrabold text-white mb-1">{profile.name}</h1>
        <p className="text-sky-200 text-sm font-medium mb-1">{profile.email}</p>
        <p className="text-white/60 text-xs">📍 {profile.location || 'Location not set'} · Joined {profile.joined}</p>
        {profile.language && (
          <span className="inline-block mt-3 bg-white/15 border border-white/25 text-white text-xs font-semibold px-4 py-1.5 rounded-full">
            📖 Learning: {profile.language} — {profile.level}
          </span>
        )}
        <button
          onClick={() => { setDraft(profile); setEditing(true); }}
          className="absolute top-6 right-6 bg-white/15 hover:bg-white/30 border border-white/25 text-white text-xs font-semibold px-4 py-2 rounded-full transition-all duration-200"
        >
          ✏️ Edit Profile
        </button>
      </section>

      <section className="px-6 -mt-10 pb-16 bg-indigo-50 dark:bg-gray-800">
        <div className="max-w-5xl mx-auto">

          {saved && (
            <div className="mb-6 bg-green-50 dark:bg-green-900/30 border border-green-200 dark:border-green-700 text-green-700 dark:text-green-300 rounded-xl px-5 py-3 text-sm font-medium text-center">
              ✅ Profile updated successfully!
            </div>
          )}

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mb-8">
            {stats.map(s => (
              <div key={s.label} className="bg-white dark:bg-gray-700 rounded-2xl p-5 shadow-sm border border-slate-100 dark:border-gray-600 text-center hover:-translate-y-0.5 transition-transform duration-200">
                <p className="text-3xl mb-2">{s.icon}</p>
                <p className="text-2xl font-extrabold text-blue-700 dark:text-sky-300">{s.value}</p>
                <p className="text-xs text-slate-500 dark:text-slate-300 font-medium mt-1">{s.label}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Personal Details */}
            <div className="bg-white dark:bg-gray-700 rounded-3xl p-7 shadow-sm border border-slate-100 dark:border-gray-600">
              <h2 className="text-base font-bold text-blue-800 dark:text-sky-300 mb-5 pb-3 border-b border-slate-100 dark:border-gray-600">Personal Details</h2>
              <ul className="flex flex-col gap-4">
                {[
                  ['👤 Name', profile.name],
                  ['✉️ Email', profile.email],
                  ['📞 Phone', profile.phone || 'Not set'],
                  ['📍 Location', profile.location || 'Not set'],
                  ['📖 Language', profile.language ? `${profile.language} — ${profile.level}` : 'Not set'],
                ].map(([label, value]) => (
                  <li key={label} className="flex justify-between text-sm">
                    <span className="text-slate-500 dark:text-slate-400 font-medium">{label}</span>
                    <span className="text-slate-800 dark:text-white font-semibold text-right max-w-[60%] truncate">{value}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Bio & Activity */}
            <div className="flex flex-col gap-6">
              <div className="bg-white dark:bg-gray-700 rounded-3xl p-7 shadow-sm border border-slate-100 dark:border-gray-600">
                <h2 className="text-base font-bold text-blue-800 dark:text-sky-300 mb-3">About Me</h2>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {profile.bio || 'No bio added yet. Click Edit Profile to add a short bio.'}
                </p>
              </div>

              <div className="bg-white dark:bg-gray-700 rounded-3xl p-7 shadow-sm border border-slate-100 dark:border-gray-600">
                <h2 className="text-base font-bold text-blue-800 dark:text-sky-300 mb-4">Recent Activity</h2>
                <ul className="flex flex-col gap-3">
                  {recentActivity.map(a => (
                    <li key={a.text} className="flex items-start gap-3">
                      <span className={`mt-1.5 w-2.5 h-2.5 rounded-full ${a.dot} flex-shrink-0`} />
                      <div>
                        <p className="text-xs font-semibold text-slate-700 dark:text-white">{a.text}</p>
                        <p className="text-xs text-slate-400">{a.time}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Edit Modal */}
      {editing && (
        <div className="fixed inset-0 bg-slate-900/60 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-3xl p-8 w-full max-w-lg shadow-2xl">
            <div className="flex justify-between items-center mb-6 pb-4 border-b border-slate-100 dark:border-gray-700">
              <h3 className="text-lg font-bold text-blue-800 dark:text-white">Edit Profile</h3>
              <button onClick={() => setEditing(false)} className="w-8 h-8 rounded-full bg-slate-100 dark:bg-gray-700 flex items-center justify-center text-slate-500 dark:text-slate-300 hover:bg-red-100 dark:hover:bg-red-900 transition text-sm">✕</button>
            </div>
            <form onSubmit={handleSave} className="flex flex-col gap-4">
              {[
                ['Full Name', 'name', 'text', 'Your full name'],
                ['Phone', 'phone', 'tel', '+1 (555) 000-0000'],
                ['Location', 'location', 'text', 'City, Country'],
              ].map(([label, field, type, ph]) => (
                <div key={field} className="flex flex-col gap-1">
                  <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">{label}</label>
                  <input
                    type={type}
                    value={(draft as any)[field]}
                    onChange={e => setDraft(prev => ({ ...prev, [field]: e.target.value }))}
                    placeholder={ph}
                    className="bg-indigo-50 dark:bg-gray-700 border border-slate-200 dark:border-gray-600 rounded-xl px-4 py-2.5 text-sm text-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-blue-400 transition"
                  />
                </div>
              ))}
              <div className="flex flex-col gap-1">
                <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">Learning Language</label>
                <select value={draft.language} onChange={e => setDraft(p => ({ ...p, language: e.target.value }))} className="bg-indigo-50 dark:bg-gray-700 border border-slate-200 dark:border-gray-600 rounded-xl px-4 py-2.5 text-sm text-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-blue-400 transition">
                  <option value="">Select language...</option>
                  {LANGUAGES.map(l => <option key={l}>{l}</option>)}
                </select>
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">Level</label>
                <select value={draft.level} onChange={e => setDraft(p => ({ ...p, level: e.target.value }))} className="bg-indigo-50 dark:bg-gray-700 border border-slate-200 dark:border-gray-600 rounded-xl px-4 py-2.5 text-sm text-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-blue-400 transition">
                  <option value="">Select level...</option>
                  {LEVELS.map(l => <option key={l}>{l}</option>)}
                </select>
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">Bio</label>
                <textarea rows={3} value={draft.bio} onChange={e => setDraft(p => ({ ...p, bio: e.target.value }))} placeholder="Tell us about yourself..." className="bg-indigo-50 dark:bg-gray-700 border border-slate-200 dark:border-gray-600 rounded-xl px-4 py-2.5 text-sm text-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-blue-400 transition resize-none" />
              </div>
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setEditing(false)} className="flex-1 bg-slate-100 dark:bg-gray-700 text-slate-600 dark:text-slate-200 font-semibold py-2.5 rounded-xl hover:bg-slate-200 dark:hover:bg-gray-600 transition text-sm">Cancel</button>
                <button type="submit" className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 rounded-xl transition-all hover:-translate-y-0.5 hover:shadow-lg text-sm">Save Changes</button>
              </div>
            </form>
          </div>
        </div>
      )}

      <Footer />
    </>
  );
}
