import { useState, useEffect, useRef } from 'react';
import Navbar from '../../components/Navbar/page';
import Footer from '../../components/Footer/page';

function useCountUp(target: number, duration: number, run: boolean) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!run) return;
    let current = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      current += step;
      if (current >= target) { current = target; clearInterval(timer); }
      setValue(Math.floor(current));
    }, 16);
    return () => clearInterval(timer);
  }, [target, duration, run]);
  return value;
}

const inp = 'w-full px-4 py-3 border border-slate-200 dark:border-gray-600 rounded-xl outline-none transition-all duration-300 text-sm text-slate-900 dark:text-white bg-slate-50 dark:bg-gray-700 focus:border-blue-600 focus:bg-white dark:focus:bg-gray-600 focus:shadow-[0_0_0_4px_rgba(37,99,235,0.10)]';
const lbl = 'block mb-2 font-semibold text-sm text-slate-900 dark:text-slate-200';

function ProgressFill({ pct }: { pct: number }) {
  const cls: Record<number, string> = {
    78: 'fill-english',
    52: 'fill-arabic',
    65: 'fill-blue',
    30: 'fill-mandarin',
    15: 'fill-french',
  };
  return <div className={cls[pct] ?? 'fill-blue'} />;
}

export default function Dashboard() {
  const [liveTime, setLiveTime]         = useState('');
  const [modalOpen, setModalOpen]       = useState(false);
  const [toast, setToast]               = useState('');
  const [toastVisible, setToastVisible] = useState(false);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const kpiCourses  = useCountUp(4,  900,  true);
  const kpiDone     = useCountUp(12, 1200, true);
  const kpiHours    = useCountUp(38, 1400, true);
  const kpiStreak   = useCountUp(7,  700,  true);

  useEffect(() => {
    const tick = () => setLiveTime(new Date().toLocaleString('en-US', {
      weekday: 'long', month: 'long', day: 'numeric',
      hour: '2-digit', minute: '2-digit', second: '2-digit',
    }));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  function showToast(msg: string) {
    setToast(msg);
    setToastVisible(true);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToastVisible(false), 3000);
  }

  const kpis = [
    { icon: '📚', num: kpiCourses, tag: 'Total Courses' },
    { icon: '👥', num: kpiDone,    tag: 'Active Students' },
    { icon: '📈', num: kpiHours,   tag: 'Completion Rate %' },
    { icon: '💰', num: kpiStreak,  tag: 'Revenue (K)' },
  ];

  const crudCards = [
    { color: 'crud-blue',   icon: '📋', title: 'View All Courses', desc: 'Browse and filter all language courses in the database.',    action: () => showToast('Loading all courses...') },
    { color: 'crud-green',  icon: '➕', title: 'Add New Course',   desc: 'Insert a new language course with tutor, level and pricing.', action: () => setModalOpen(true) },
    { color: 'crud-orange', icon: '✏️', title: 'Update Course',    desc: 'Edit course details, schedule, or tutor assignment.',         action: () => showToast('Select a course to update...') },
    { color: 'crud-red',    icon: '🗑️', title: 'Delete Course',    desc: 'Remove a course permanently from the database.',              action: () => showToast('Select a course to delete...') },
  ];

  const barData = [
    { cls: 'bh-english',  label: '🇬🇧 EN' },
    { cls: 'bh-arabic',   label: '🇸🇦 AR' },
    { cls: 'bh-mandarin', label: '🇨🇳 ZH' },
    { cls: 'bh-french',   label: '🇫🇷 FR' },
    { cls: 'bh-spanish',  label: '🇪🇸 ES' },
    { cls: 'bh-german',   label: '🇩🇪 DE' },
  ];

  const enrollData = [
    { lang: '🇬🇧 English – Advanced',   count: '1,240 students · 78%', pct: 78 },
    { lang: '🇸🇦 Arabic – Intermediate', count: '830 students · 52%',   pct: 52 },
    { lang: '🇪🇸 Spanish – Beginner',    count: '1,040 students · 65%', pct: 65 },
    { lang: '🇨🇳 Mandarin – Beginner',   count: '480 students · 30%',   pct: 30 },
    { lang: '🇫🇷 French – Beginner',     count: '240 students · 15%',   pct: 15 },
  ];

  const tableRows = [
    { id: '001', name: 'English Advanced',    lang: '🇬🇧 English',  tutor: 'Ms. Sara Al-Farsi',  students: '1,240', price: '$49/mo', status: 'Active' },
    { id: '002', name: 'Arabic Intermediate', lang: '🇸🇦 Arabic',   tutor: 'Mr. Khalid Hassan',  students: '830',   price: '$39/mo', status: 'Active' },
    { id: '003', name: 'Mandarin Beginner',   lang: '🇨🇳 Mandarin', tutor: 'Ms. Li Wei',          students: '480',   price: '$44/mo', status: 'Pending' },
    { id: '004', name: 'French Beginner',     lang: '🇫🇷 French',   tutor: 'Mr. Pierre Dupont',  students: '240',   price: '$35/mo', status: 'Active' },
    { id: '005', name: 'Spanish Beginner',    lang: '🇪🇸 Spanish',  tutor: 'Ms. Maria Garcia',   students: '1,040', price: '$39/mo', status: 'Inactive' },
    { id: '006', name: 'German Beginner',     lang: '🇩🇪 German',   tutor: 'Mr. Hans Muller',    students: '320',   price: '$42/mo', status: 'Active' },
  ];

  const statusCls: Record<string, string> = {
    Active:   'bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-400',
    Pending:  'bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-400',
    Inactive: 'bg-red-100   dark:bg-red-900/40   text-red-600   dark:text-red-400',
  };

  const quickLinks = [
    { icon: '👨‍🏫', label: 'Manage Tutors' },   { icon: '📊', label: 'Student Reports' },
    { icon: '💳',  label: 'Billing' },            { icon: '📅', label: 'Schedule' },
    { icon: '⚙️',  label: 'Settings' },           { icon: '🔔', label: 'Notifications' },
    { icon: '💾',  label: 'Backup Data' },         { icon: '📤', label: 'Export Report' },
  ];

  const activityItems = [
    { dot: 'bg-green-500', text: 'New course "German Beginner" added by Admin',             time: 'Today, 2:15 PM' },
    { dot: 'bg-blue-500',  text: 'Arabic Intermediate course updated — new tutor assigned', time: 'Today, 11:40 AM' },
    { dot: 'bg-amber-500', text: 'Spanish Beginner set to Inactive pending review',         time: 'Yesterday, 4:00 PM' },
    { dot: 'bg-green-500', text: '240 new student enrollments recorded this week',          time: '10 May, 9:00 AM' },
    { dot: 'bg-blue-500',  text: 'Monthly revenue report exported — $128K total',           time: '9 May, 5:30 PM' },
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-gray-900 transition-colors duration-300">
      <Navbar />

      {/* ── Admin Hero ── */}
      <header className="bg-dash-hero-grad px-14 pt-10 pb-14 max-md:px-5 max-md:pt-8 max-md:pb-10">
        <div className="max-w-[1360px] mx-auto">
          <div className="flex justify-between items-center flex-wrap gap-4 mb-9">
            <div>
              <span className="block text-[11px] font-bold tracking-widest uppercase text-blue-300 mb-1">Shield Administrator Panel</span>
              <h1 className="text-[32px] font-extrabold text-white text-left mb-1">Course Dashboard</h1>
              <p className="text-white/70 text-sm">{liveTime || 'Loading...'}</p>
            </div>
            <div className="dash-avatar-bg w-[68px] h-[68px] rounded-full flex items-center justify-center text-2xl font-extrabold text-white shrink-0">AD</div>
          </div>
          <div className="flex flex-wrap gap-4">
            {kpis.map(({ icon, num, tag }) => (
              <div key={tag} className="stat-glass flex-1 basis-[180px] rounded-2xl p-6 flex items-center gap-4 transition-all duration-300 hover:-translate-y-1 max-md:basis-[140px]">
                <span className="text-4xl leading-none shrink-0">{icon}</span>
                <div>
                  <span className="block text-[34px] font-extrabold text-white leading-none">{num}</span>
                  <span className="block text-xs text-white/70 font-medium mt-1">{tag}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </header>

      {/* ── CRUD Section ── */}
      <div className="px-14 pt-11 max-w-[1360px] mx-auto max-md:px-4">
        <h2 className="text-blue-800 dark:text-sky-300 mb-5 text-xl font-bold">Course Management</h2>
        <div className="grid-crud">
          {crudCards.map(({ color, icon, title, desc, action }) => (
            <div key={title} onClick={action} className={`${color} rounded-[18px] p-7 cursor-pointer transition-all duration-300 flex flex-col gap-3 hover:-translate-y-1.5`}>
              <span className="text-5xl leading-none">{icon}</span>
              <p className="crud-title text-[17px] font-bold m-0">{title}</p>
              <p className="text-[13px] text-slate-500 dark:text-slate-300 m-0">{desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ── Analytics ── */}
      <div className="px-14 pt-9 max-w-[1360px] mx-auto max-md:px-4">
        <div className="grid-chart">
          {/* Bar chart */}
          <div className="bg-white dark:bg-gray-800 rounded-[20px] p-7 border border-slate-200 dark:border-gray-700 shadow-card">
            <p className="text-sm font-bold text-slate-700 dark:text-sky-300 mb-5">📊 Students Enrolled by Language</p>
            <div className="flex items-end gap-4 h-[160px] px-2">
              {barData.map(({ cls, label }) => (
                <div key={label} className="flex flex-col items-center gap-2 flex-1">
                  <div className={`bg-bar-grad w-full rounded-t-lg transition-all duration-500 ${cls}`} />
                  <span className="text-[11px] text-slate-500 dark:text-slate-400 font-medium text-center">{label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Progress bars */}
          <div className="bg-white dark:bg-gray-800 rounded-[20px] p-7 border border-slate-200 dark:border-gray-700 shadow-card">
            <p className="text-sm font-bold text-slate-700 dark:text-sky-300 mb-5">📈 Course Completion Rates</p>
            <ul className="list-none flex flex-col gap-3">
              {enrollData.map(({ lang, count, pct }) => (
                <li key={lang} className="flex flex-col gap-1">
                  <div className="flex justify-between items-center">
                    <span className="text-[13px] font-semibold text-slate-700 dark:text-slate-200">{lang}</span>
                    <span className="text-[12px] text-slate-400">{count}</span>
                  </div>
                  <div className="h-2 bg-slate-200 dark:bg-gray-600 rounded-full overflow-hidden">
                    <ProgressFill pct={pct} />
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* ── Data Table ── */}
      <div className="px-14 py-9 max-w-[1360px] mx-auto max-md:px-4">
        <h3 className="text-[17px] text-blue-800 dark:text-sky-300 font-bold mb-4">📋 Course Records</h3>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-card">
            <thead>
              <tr>
                {['#', 'Course Name', 'Language', 'Tutor', 'Students', 'Price', 'Status', 'Actions'].map(h => (
                  <th key={h} className="bg-blue-800 dark:bg-blue-900 text-white px-4 py-3 text-sm text-left font-semibold">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {tableRows.map(({ id, name, lang, tutor, students, price, status }) => (
                <tr key={id} className="hover:bg-blue-50 dark:hover:bg-gray-700 transition-colors">
                  {[id, name, lang, tutor, students, price].map((v, i) => (
                    <td key={i} className="px-4 py-3 border-b border-slate-100 dark:border-gray-700 text-sm text-slate-700 dark:text-slate-300">{v}</td>
                  ))}
                  <td className="px-4 py-3 border-b border-slate-100 dark:border-gray-700 text-sm">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${statusCls[status]}`}>{status}</span>
                  </td>
                  <td className="px-4 py-3 border-b border-slate-100 dark:border-gray-700 text-sm">
                    <button
                      onClick={() => showToast(`Editing course ${id}...`)}
                      className="px-4 py-1.5 rounded-lg bg-blue-600 text-white text-xs font-semibold border-0 cursor-pointer transition-all duration-300 hover:bg-blue-800"
                    >
                      Edit
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* ── Quick Links ── */}
      <div className="px-14 py-9 max-w-[1360px] mx-auto max-md:px-4">
        <h3 className="text-[17px] text-blue-800 dark:text-sky-300 font-bold mb-4">🔗 Quick Links</h3>
        <div className="grid-links">
          {quickLinks.map(({ icon, label }) => (
            <div
              key={label}
              onClick={() => showToast(`Opening ${label}...`)}
              className="bg-white dark:bg-gray-800 rounded-2xl p-5 text-center cursor-pointer border border-slate-200 dark:border-gray-700 transition-all duration-300 flex flex-col items-center gap-2 shadow-link hover:bg-blue-600 hover:border-blue-600 hover:-translate-y-1 group"
            >
              <span className="text-3xl">{icon}</span>
              <p className="text-xs font-semibold text-slate-600 dark:text-slate-300 m-0 transition-colors duration-300 group-hover:text-white">{label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ── Recent Activity ── */}
      <div className="max-w-[1360px] mx-auto mb-16 px-14 max-md:px-4">
        <h3 className="text-[17px] text-blue-800 dark:text-sky-300 font-bold mb-4">🕐 Recent Activity</h3>
        <ul className="list-none bg-white dark:bg-gray-800 rounded-[20px] overflow-hidden border border-slate-200 dark:border-gray-700 shadow-card">
          {activityItems.map(({ dot, text, time }, i) => (
            <li key={i} className="flex items-center gap-4 px-7 py-4 border-b border-slate-100 dark:border-gray-700 last:border-b-0 transition-all duration-200 hover:bg-slate-50 dark:hover:bg-gray-700">
              <span className={`w-3 h-3 rounded-full shrink-0 ${dot}`} />
              <div>
                <p className="text-sm font-medium text-slate-800 dark:text-slate-100 m-0">{text}</p>
                <p className="text-xs text-slate-400 mt-0.5">{time}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {/* ── Modal ── */}
      <div className={`modal-overlay fixed inset-0 z-[9998] flex items-center justify-center transition-opacity duration-300 ${modalOpen ? 'modal-overlay-show' : 'modal-overlay-hidden'}`}>
        <div className="bg-white dark:bg-gray-800 rounded-[22px] w-full max-w-[500px] mx-4 overflow-hidden shadow-modal">
          <div className="bg-modal-header-grad flex justify-between items-center px-8 py-5 border-b border-slate-100 dark:border-gray-700">
            <h3 className="text-white text-lg font-bold m-0">➕ Add New Course</h3>
            <button onClick={() => setModalOpen(false)} className="bg-white/20 text-white border-0 w-9 h-9 rounded-full flex items-center justify-center text-xl cursor-pointer transition-all duration-200 p-0 hover:bg-white/40">✕</button>
          </div>
          <form onSubmit={e => { e.preventDefault(); showToast('Course added successfully!'); setModalOpen(false); }} className="p-8">
            {[
              { id: 'course-name', label: 'Course Name',      type: 'text',   ph: 'e.g. English Advanced' },
              { id: 'tutor',       label: 'Tutor Name',        type: 'text',   ph: 'e.g. Ms. Sara Al-Farsi' },
              { id: 'price',       label: 'Monthly Price ($)', type: 'number', ph: 'e.g. 49' },
            ].map(({ id, label, type, ph }) => (
              <div key={id} className="mb-5">
                <label htmlFor={id} className={lbl}>{label}</label>
                <input type={type} id={id} placeholder={ph} className={inp} />
              </div>
            ))}
            <div className="mb-5">
              <label htmlFor="m-language" className={lbl}>Language</label>
              <select id="m-language" className={inp}>
                <option value="">Select a language...</option>
                {['English', 'Arabic', 'Mandarin Chinese', 'French', 'Spanish', 'German'].map(l => <option key={l}>{l}</option>)}
              </select>
            </div>
            <div className="mb-5">
              <label htmlFor="level" className={lbl}>Level</label>
              <select id="level" className={inp}>
                <option value="">Select a level...</option>
                {['Beginner', 'Intermediate', 'Advanced'].map(l => <option key={l}>{l}</option>)}
              </select>
            </div>
            <div className="flex justify-end gap-3 mt-2">
              <button type="button" onClick={() => setModalOpen(false)} className="bg-slate-100 dark:bg-gray-700 text-slate-600 dark:text-slate-200 border-0 px-6 py-3 rounded-xl font-semibold text-sm cursor-pointer transition-all duration-200 hover:bg-slate-200 dark:hover:bg-gray-600">Cancel</button>
              <button type="submit" className="px-7 py-3 rounded-xl bg-blue-600 text-white font-semibold text-sm cursor-pointer transition-all duration-300 hover:bg-blue-800 border-0">Save Course</button>
            </div>
          </form>
        </div>
      </div>

      {/* ── Toast ── */}
      <div className={`toast-base fixed bottom-7 right-7 text-white px-7 py-3 rounded-2xl text-sm font-semibold pointer-events-none z-[9999] transition-all duration-300 ${toastVisible ? 'toast-show' : 'toast-hidden'}`}>
        {toast}
      </div>

      <Footer />
    </div>
  );
}
