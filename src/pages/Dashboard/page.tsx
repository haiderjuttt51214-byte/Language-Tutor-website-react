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

export default function Dashboard() {
  const [liveTime, setLiveTime] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [toast, setToast] = useState('');
  const [toastVisible, setToastVisible] = useState(false);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const kpiCourses = useCountUp(4, 900, true);
  const kpiDone    = useCountUp(12, 1200, true);
  const kpiHours   = useCountUp(38, 1400, true);
  const kpiStreak  = useCountUp(7, 700, true);

  useEffect(() => {
    const tick = () => {
      setLiveTime(new Date().toLocaleString('en-US', {
        weekday: 'long', month: 'long', day: 'numeric',
        hour: '2-digit', minute: '2-digit', second: '2-digit'
      }));
    };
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

  return (
    <>
      <Navbar />

      <header className="admin-hero">
        <div className="admin-welcome">
          <div>
            <span className="admin-role">Shield Administrator Panel</span>
            <h1>Course Dashboard</h1>
            <p>{liveTime || 'Loading...'}</p>
          </div>
          <div className="dash-avatar">AD</div>
        </div>
        <div className="dash-stats">
          <div className="stat-card">
            <span className="stat-icon">??</span>
            <div><span className="stat-num">{kpiCourses}</span><span className="stat-tag">Total Courses</span></div>
          </div>
          <div className="stat-card">
            <span className="stat-icon">??</span>
            <div><span className="stat-num">{kpiDone}</span><span className="stat-tag">Active Students</span></div>
          </div>
          <div className="stat-card">
            <span className="stat-icon">?</span>
            <div><span className="stat-num">{kpiHours}</span><span className="stat-tag">Completion Rate %</span></div>
          </div>
          <div className="stat-card">
            <span className="stat-icon">??</span>
            <div><span className="stat-num">{kpiStreak}</span><span className="stat-tag">Revenue (K)</span></div>
          </div>
        </div>
      </header>

      <div className="crud-section">
        <h2>Course Management</h2>
        <div className="crud-grid">
          <div className="crud-card crud-blue" onClick={() => showToast('Loading all courses...')}>
            <span className="crud-icon">??</span>
            <p className="crud-title">View All Courses</p>
            <p className="crud-desc">Browse and filter all language courses in the database.</p>
          </div>
          <div className="crud-card crud-green" onClick={() => setModalOpen(true)}>
            <span className="crud-icon">?</span>
            <p className="crud-title">Add New Course</p>
            <p className="crud-desc">Insert a new language course with tutor, level and pricing.</p>
          </div>
          <div className="crud-card crud-orange" onClick={() => showToast('Select a course to update...')}>
            <span className="crud-icon">??</span>
            <p className="crud-title">Update Course</p>
            <p className="crud-desc">Edit course details, schedule, or tutor assignment.</p>
          </div>
          <div className="crud-card crud-red" onClick={() => showToast('Select a course to delete...')}>
            <span className="crud-icon">???</span>
            <p className="crud-title">Delete Course</p>
            <p className="crud-desc">Remove a course permanently from the database.</p>
          </div>
        </div>
      </div>

      <div className="analytics-section">
        <div className="chart-grid">
          <div className="chart-card">
            <p className="chart-title">?? Students Enrolled by Language</p>
            <div className="bar-chart">
              <div className="bar-col"><div className="bar-fill bh-english"></div><span className="bar-label">???? EN</span></div>
              <div className="bar-col"><div className="bar-fill bh-arabic"></div><span className="bar-label">???? AR</span></div>
              <div className="bar-col"><div className="bar-fill bh-mandarin"></div><span className="bar-label">???? ZH</span></div>
              <div className="bar-col"><div className="bar-fill bh-french"></div><span className="bar-label">???? FR</span></div>
              <div className="bar-col"><div className="bar-fill bh-spanish"></div><span className="bar-label">???? ES</span></div>
              <div className="bar-col"><div className="bar-fill bh-german"></div><span className="bar-label">???? DE</span></div>
            </div>
          </div>
          <div className="chart-card">
            <p className="chart-title">?? Course Completion Rates</p>
            <ul className="enroll-list">
              <li className="enroll-item">
                <div className="enroll-meta"><span className="enroll-lang">???? English – Advanced</span><span className="enroll-count">1,240 students · 78%</span></div>
                <div className="progress-bar"><div className="fill-english"></div></div>
              </li>
              <li className="enroll-item">
                <div className="enroll-meta"><span className="enroll-lang">???? Arabic – Intermediate</span><span className="enroll-count">830 students · 52%</span></div>
                <div className="progress-bar"><div className="fill-arabic"></div></div>
              </li>
              <li className="enroll-item">
                <div className="enroll-meta"><span className="enroll-lang">???? Spanish – Beginner</span><span className="enroll-count">1,040 students · 65%</span></div>
                <div className="progress-bar"><div className="fill-blue"></div></div>
              </li>
              <li className="enroll-item">
                <div className="enroll-meta"><span className="enroll-lang">???? Mandarin – Beginner</span><span className="enroll-count">480 students · 30%</span></div>
                <div className="progress-bar"><div className="fill-mandarin"></div></div>
              </li>
              <li className="enroll-item">
                <div className="enroll-meta"><span className="enroll-lang">???? French – Beginner</span><span className="enroll-count">240 students · 15%</span></div>
                <div className="progress-bar"><div className="fill-french"></div></div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="data-section">
        <h3>?? Course Records</h3>
        <table>
          <thead>
            <tr><th>#</th><th>Course Name</th><th>Language</th><th>Tutor</th><th>Students</th><th>Price</th><th>Status</th><th>Actions</th></tr>
          </thead>
          <tbody>
            <tr><td>001</td><td>English Advanced</td><td>???? English</td><td>Ms. Sara Al-Farsi</td><td>1,240</td><td>$49/mo</td><td><span className="status-badge badge-active">Active</span></td><td><button onClick={() => showToast('Editing course 001...')}>Edit</button></td></tr>
            <tr><td>002</td><td>Arabic Intermediate</td><td>???? Arabic</td><td>Mr. Khalid Hassan</td><td>830</td><td>$39/mo</td><td><span className="status-badge badge-active">Active</span></td><td><button onClick={() => showToast('Editing course 002...')}>Edit</button></td></tr>
            <tr><td>003</td><td>Mandarin Beginner</td><td>???? Mandarin</td><td>Ms. Li Wei</td><td>480</td><td>$44/mo</td><td><span className="status-badge badge-pending">Pending</span></td><td><button onClick={() => showToast('Editing course 003...')}>Edit</button></td></tr>
            <tr><td>004</td><td>French Beginner</td><td>???? French</td><td>Mr. Pierre Dupont</td><td>240</td><td>$35/mo</td><td><span className="status-badge badge-active">Active</span></td><td><button onClick={() => showToast('Editing course 004...')}>Edit</button></td></tr>
            <tr><td>005</td><td>Spanish Beginner</td><td>???? Spanish</td><td>Ms. Maria Garcia</td><td>1,040</td><td>$39/mo</td><td><span className="status-badge badge-inactive">Inactive</span></td><td><button onClick={() => showToast('Editing course 005...')}>Edit</button></td></tr>
            <tr><td>006</td><td>German Beginner</td><td>???? German</td><td>Mr. Hans Muller</td><td>320</td><td>$42/mo</td><td><span className="status-badge badge-active">Active</span></td><td><button onClick={() => showToast('Editing course 006...')}>Edit</button></td></tr>
          </tbody>
        </table>
      </div>

      <div className="links-section">
        <h3>?? Quick Links</h3>
        <div className="link-grid">
          {[
            { icon: '?????', label: 'Manage Tutors' },
            { icon: '??', label: 'Student Reports' },
            { icon: '??', label: 'Billing' },
            { icon: '??', label: 'Schedule' },
            { icon: '??', label: 'Settings' },
            { icon: '??', label: 'Notifications' },
            { icon: '??', label: 'Backup Data' },
            { icon: '??', label: 'Export Report' },
          ].map(({ icon, label }) => (
            <div className="link-card" key={label} onClick={() => showToast(`Opening ${label}...`)}>
              <span className="link-icon">{icon}</span>
              <p>{label}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="dash-activity">
        <h3>?? Recent Activity</h3>
        <ul className="activity-list">
          <li className="activity-item"><span className="dot dot-green"></span><div><p className="activity-text">New course "German Beginner" added by Admin</p><p className="activity-time">Today, 2:15 PM</p></div></li>
          <li className="activity-item"><span className="dot dot-blue"></span><div><p className="activity-text">Arabic Intermediate course updated — new tutor assigned</p><p className="activity-time">Today, 11:40 AM</p></div></li>
          <li className="activity-item"><span className="dot dot-yellow"></span><div><p className="activity-text">Spanish Beginner set to Inactive pending review</p><p className="activity-time">Yesterday, 4:00 PM</p></div></li>
          <li className="activity-item"><span className="dot dot-green"></span><div><p className="activity-text">240 new student enrollments recorded this week</p><p className="activity-time">10 May, 9:00 AM</p></div></li>
          <li className="activity-item"><span className="dot dot-blue"></span><div><p className="activity-text">Monthly revenue report exported — $128K total</p><p className="activity-time">9 May, 5:30 PM</p></div></li>
        </ul>
      </div>

      {/* Modal */}
      <div className={`modal-overlay${modalOpen ? ' active' : ''}`}>
        <div className="modal-card">
          <div className="modal-header">
            <h3>? Add New Course</h3>
            <button className="modal-close" onClick={() => setModalOpen(false)}>?</button>
          </div>
          <form onSubmit={(e) => { e.preventDefault(); showToast('Course added successfully!'); setModalOpen(false); }}>
            <div><label htmlFor="course-name">Course Name</label><input type="text" id="course-name" placeholder="e.g. English Advanced" /></div>
            <div>
              <label htmlFor="m-language">Language</label>
              <select id="m-language">
                <option value="">Select a language...</option>
                <option>English</option><option>Arabic</option><option>Mandarin Chinese</option>
                <option>French</option><option>Spanish</option><option>German</option>
              </select>
            </div>
            <div>
              <label htmlFor="level">Level</label>
              <select id="level">
                <option value="">Select a level...</option>
                <option>Beginner</option><option>Intermediate</option><option>Advanced</option>
              </select>
            </div>
            <div><label htmlFor="tutor">Tutor Name</label><input type="text" id="tutor" placeholder="e.g. Ms. Sara Al-Farsi" /></div>
            <div><label htmlFor="price">Monthly Price ($)</label><input type="number" id="price" placeholder="e.g. 49" /></div>
            <div className="modal-footer">
              <button type="button" className="btn-cancel" onClick={() => setModalOpen(false)}>Cancel</button>
              <button type="submit">Save Course</button>
            </div>
          </form>
        </div>
      </div>

      {/* Toast */}
      <div className={`toast${toastVisible ? ' show' : ''}`}>{toast}</div>

      <Footer />
    </>
  );
}
