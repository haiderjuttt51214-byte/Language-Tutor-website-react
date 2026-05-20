import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../../components/Navbar/page';
import Footer from '../../components/Footer/page';

interface UserProfile {
  id: string;
  name: string;
  email: string;
  language: string;
  level: string;
  joined: string;
  bio: string;
  location: string;
  phone: string;
  avatar: string;
  role: string;
  isOnline: boolean;
  lastSeen: string;
  coursesCompleted: number;
  hoursLearned: number;
  rating: number;
  isPermanent?: boolean;
}

// Permanent demo users that always appear
const PERMANENT_USERS: UserProfile[] = [
  {
    id: 'demo-1',
    name: 'Sarah Johnson',
    email: 'sarah.johnson@example.com',
    language: 'Spanish',
    level: 'Advanced',
    joined: 'January 2024',
    bio: 'Passionate language learner and travel enthusiast. Love connecting with people from different cultures.',
    location: 'New York, USA',
    phone: '+1 (555) 123-4567',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
    role: 'Premium Student',
    isOnline: true,
    lastSeen: 'Now',
    coursesCompleted: 8,
    hoursLearned: 120,
    rating: 4.9,
    isPermanent: true,
  },
  {
    id: 'demo-2',
    name: 'Ahmed Hassan',
    email: 'ahmed.hassan@example.com',
    language: 'English',
    level: 'Intermediate',
    joined: 'March 2024',
    bio: 'Software engineer learning English for international opportunities. Focused on business communication.',
    location: 'Cairo, Egypt',
    phone: '+20 123 456 7890',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    role: 'Student',
    isOnline: false,
    lastSeen: '2 hours ago',
    coursesCompleted: 5,
    hoursLearned: 85,
    rating: 4.7,
    isPermanent: true,
  },
  {
    id: 'demo-3',
    name: 'Li Wei',
    email: 'li.wei@example.com',
    language: 'French',
    level: 'Beginner',
    joined: 'February 2024',
    bio: 'University student preparing for exchange program in France. Excited to learn French culture and language.',
    location: 'Beijing, China',
    phone: '+86 138 0013 8000',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
    role: 'Student',
    isOnline: true,
    lastSeen: 'Now',
    coursesCompleted: 3,
    hoursLearned: 45,
    rating: 4.8,
    isPermanent: true,
  },
  {
    id: 'demo-4',
    name: 'Maria Rodriguez',
    email: 'maria.rodriguez@example.com',
    language: 'German',
    level: 'Advanced',
    joined: 'December 2023',
    bio: 'Business professional expanding career opportunities in Europe. Specializing in technical German vocabulary.',
    location: 'Madrid, Spain',
    phone: '+34 612 345 678',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face',
    role: 'Premium Student',
    isOnline: false,
    lastSeen: '1 day ago',
    coursesCompleted: 12,
    hoursLearned: 200,
    rating: 5.0,
    isPermanent: true,
  },
  {
    id: 'demo-5',
    name: 'James Wilson',
    email: 'james.wilson@example.com',
    language: 'Mandarin',
    level: 'Intermediate',
    joined: 'April 2024',
    bio: 'Entrepreneur learning Mandarin for business expansion in Asia. Interested in cultural exchange and networking.',
    location: 'London, UK',
    phone: '+44 20 7946 0958',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    role: 'Business Student',
    isOnline: true,
    lastSeen: 'Now',
    coursesCompleted: 6,
    hoursLearned: 95,
    rating: 4.6,
    isPermanent: true,
  },
  {
    id: 'demo-6',
    name: 'Fatima Al-Zahra',
    email: 'fatima.alzahra@example.com',
    language: 'Arabic',
    level: 'Advanced',
    joined: 'November 2023',
    bio: 'Language tutor and cultural ambassador. Helping others discover the beauty of Arabic language and Middle Eastern culture.',
    location: 'Dubai, UAE',
    phone: '+971 50 123 4567',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face',
    role: 'Tutor',
    isOnline: false,
    lastSeen: '30 minutes ago',
    coursesCompleted: 15,
    hoursLearned: 300,
    rating: 4.9,
    isPermanent: true,
  },
];

const DEFAULT_PROFILE: UserProfile = {
  id: 'user-' + Date.now(),
  name: 'Guest User',
  email: '',
  language: '',
  level: '',
  joined: new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
  bio: '',
  location: '',
  phone: '',
  avatar: '',
  role: 'Student',
  isOnline: true,
  lastSeen: 'Now',
  coursesCompleted: 0,
  hoursLearned: 0,
  rating: 0,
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
  const [searchTerm, setSearchTerm] = useState('');
  const [filterLevel, setFilterLevel] = useState('');
  const [filterLanguage, setFilterLanguage] = useState('');

  const isLoggedIn = Boolean(savedProfile?.email);

  // Combine permanent users with logged-in user
  const allUsers = [...PERMANENT_USERS];
  if (isLoggedIn && profile.email) {
    const userProfile = { ...profile, isPermanent: false };
    allUsers.unshift(userProfile); // Add logged-in user at the beginning
  }

  // Filter users based on search and filters
  const filteredUsers = allUsers.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.language.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesLevel = !filterLevel || user.level === filterLevel;
    const matchesLanguage = !filterLanguage || user.language === filterLanguage;
    
    return matchesSearch && matchesLevel && matchesLanguage;
  });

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

  function getRoleColor(role: string) {
    switch (role) {
      case 'Premium Student': return 'bg-gradient-to-r from-purple-500 to-pink-500';
      case 'Tutor': return 'bg-gradient-to-r from-green-500 to-emerald-500';
      case 'Business Student': return 'bg-gradient-to-r from-blue-500 to-cyan-500';
      default: return 'bg-gradient-to-r from-gray-500 to-slate-500';
    }
  }

  function getLevelColor(level: string) {
    switch (level) {
      case 'Beginner': return 'text-green-600 bg-green-100 dark:text-green-400 dark:bg-green-900/30';
      case 'Intermediate': return 'text-yellow-600 bg-yellow-100 dark:text-yellow-400 dark:bg-yellow-900/30';
      case 'Advanced': return 'text-red-600 bg-red-100 dark:text-red-400 dark:bg-red-900/30';
      default: return 'text-gray-600 bg-gray-100 dark:text-gray-400 dark:bg-gray-900/30';
    }
  }

  return (
    <>
      <Navbar />

      {/* Header Section */}
      <section className="bg-gradient-to-br from-blue-900 via-indigo-800 to-purple-900 py-20 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl font-extrabold text-white mb-4">Language Learning Community</h1>
          <p className="text-xl text-blue-200 mb-8 max-w-3xl mx-auto">
            Connect with fellow language learners from around the world. Share experiences, practice together, and grow your skills.
          </p>
          
          {!isLoggedIn && (
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <button
                onClick={() => navigate('/login')}
                className="bg-white text-blue-900 font-bold px-8 py-3 rounded-xl hover:bg-blue-50 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg"
              >
                Join the Community
              </button>
              <button
                onClick={() => navigate('/signup')}
                className="bg-transparent border-2 border-white text-white font-bold px-8 py-3 rounded-xl hover:bg-white hover:text-blue-900 transition-all duration-200"
              >
                Sign Up Free
              </button>
            </div>
          )}

          {/* Search and Filter Section */}
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search by name, location, or language..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full bg-white/20 border border-white/30 rounded-xl px-4 py-3 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50 transition-all"
                />
                <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-white/70">
                  🔍
                </div>
              </div>
              
              <select
                value={filterLanguage}
                onChange={(e) => setFilterLanguage(e.target.value)}
                className="bg-white/20 border border-white/30 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-white/50 transition-all"
              >
                <option value="" className="text-gray-900">All Languages</option>
                {LANGUAGES.map(lang => (
                  <option key={lang} value={lang} className="text-gray-900">{lang}</option>
                ))}
              </select>

              <select
                value={filterLevel}
                onChange={(e) => setFilterLevel(e.target.value)}
                className="bg-white/20 border border-white/30 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-white/50 transition-all"
              >
                <option value="" className="text-gray-900">All Levels</option>
                {LEVELS.map(level => (
                  <option key={level} value={level} className="text-gray-900">{level}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Users Grid Section */}
      <section className="py-16 px-6 bg-gradient-to-br from-gray-50 to-blue-50 dark:from-gray-900 dark:to-gray-800 min-h-screen">
        <div className="max-w-7xl mx-auto">
          
          {saved && (
            <div className="mb-8 bg-green-50 dark:bg-green-900/30 border border-green-200 dark:border-green-700 text-green-700 dark:text-green-300 rounded-xl px-6 py-4 text-center font-medium">
              ✅ Profile updated successfully!
            </div>
          )}

          {/* Results Header */}
          <div className="flex flex-col sm:flex-row justify-between items-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4 sm:mb-0">
              Community Members ({filteredUsers.length})
            </h2>
            {isLoggedIn && (
              <button
                onClick={() => { setDraft(profile); setEditing(true); }}
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-xl transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg"
              >
                ✏️ Edit My Profile
              </button>
            )}
          </div>

          {/* Users Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredUsers.map((user) => (
              <div
                key={user.id}
                className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-100 dark:border-gray-700 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group"
              >
                {/* Avatar and Online Status */}
                <div className="relative mb-4">
                  <div className="w-20 h-20 mx-auto rounded-full overflow-hidden bg-gradient-to-br from-blue-400 to-purple-500 p-0.5">
                    {user.avatar ? (
                      <img
                        src={user.avatar}
                        alt={user.name}
                        className="w-full h-full rounded-full object-cover bg-white"
                      />
                    ) : (
                      <div className="w-full h-full rounded-full bg-white flex items-center justify-center text-2xl font-bold text-gray-700">
                        {getInitials(user.name)}
                      </div>
                    )}
                  </div>
                  
                  {/* Online Status */}
                  <div className={`absolute -bottom-1 -right-1 w-6 h-6 rounded-full border-3 border-white dark:border-gray-800 ${
                    user.isOnline ? 'bg-green-500' : 'bg-gray-400'
                  }`}>
                    <div className={`w-full h-full rounded-full ${user.isOnline ? 'animate-pulse bg-green-400' : ''}`}></div>
                  </div>
                </div>

                {/* User Info */}
                <div className="text-center mb-4">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {user.name}
                  </h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">📍 {user.location}</p>
                  
                  {/* Role Badge */}
                  <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold text-white ${getRoleColor(user.role)} shadow-sm`}>
                    {user.role}
                  </span>
                </div>

                {/* Language and Level */}
                <div className="flex justify-between items-center mb-4">
                  <div className="text-center flex-1">
                    <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Learning</p>
                    <p className="font-semibold text-gray-900 dark:text-white text-sm">{user.language}</p>
                  </div>
                  <div className="text-center flex-1">
                    <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Level</p>
                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${getLevelColor(user.level)}`}>
                      {user.level}
                    </span>
                  </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-3 mb-4">
                  <div className="text-center bg-gray-50 dark:bg-gray-700 rounded-lg p-2">
                    <p className="text-lg font-bold text-blue-600 dark:text-blue-400">{user.coursesCompleted}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Courses</p>
                  </div>
                  <div className="text-center bg-gray-50 dark:bg-gray-700 rounded-lg p-2">
                    <p className="text-lg font-bold text-green-600 dark:text-green-400">{user.hoursLearned}h</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Learned</p>
                  </div>
                </div>

                {/* Rating */}
                <div className="flex justify-center items-center mb-4">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className={`text-sm ${i < Math.floor(user.rating) ? 'text-yellow-400' : 'text-gray-300'}`}>
                        ⭐
                      </span>
                    ))}
                    <span className="text-sm text-gray-600 dark:text-gray-400 ml-1">({user.rating})</span>
                  </div>
                </div>

                {/* Bio Preview */}
                <p className="text-xs text-gray-600 dark:text-gray-300 text-center mb-4 line-clamp-2">
                  {user.bio || 'No bio available'}
                </p>

                {/* Status */}
                <div className="text-center">
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    {user.isOnline ? (
                      <span className="text-green-600 dark:text-green-400 font-medium">🟢 Online now</span>
                    ) : (
                      <span>Last seen {user.lastSeen}</span>
                    )}
                  </p>
                </div>

                {/* Connect Button */}
                <button className="w-full mt-4 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-semibold py-2 px-4 rounded-lg transition-all duration-200 hover:shadow-lg transform hover:scale-105">
                  Connect
                </button>
              </div>
            ))}
          </div>

          {/* No Results */}
          {filteredUsers.length === 0 && (
            <div className="text-center py-16">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">No members found</h3>
              <p className="text-gray-600 dark:text-gray-400">Try adjusting your search criteria or filters.</p>
            </div>
          )}
        </div>
      </section>

      {/* Edit Profile Modal */}
      {editing && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 w-full max-w-2xl shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-6 pb-4 border-b border-gray-200 dark:border-gray-700">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Edit Profile</h3>
              <button 
                onClick={() => setEditing(false)} 
                className="w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center text-gray-500 dark:text-gray-300 hover:bg-red-100 dark:hover:bg-red-900 transition-all"
              >
                ✕
              </button>
            </div>
            
            <form onSubmit={handleSave} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Full Name</label>
                  <input
                    type="text"
                    value={draft.name}
                    onChange={e => setDraft(prev => ({ ...prev, name: e.target.value }))}
                    placeholder="Your full name"
                    className="w-full bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-xl px-4 py-3 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Phone</label>
                  <input
                    type="tel"
                    value={draft.phone}
                    onChange={e => setDraft(prev => ({ ...prev, phone: e.target.value }))}
                    placeholder="+1 (555) 000-0000"
                    className="w-full bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-xl px-4 py-3 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Location</label>
                  <input
                    type="text"
                    value={draft.location}
                    onChange={e => setDraft(prev => ({ ...prev, location: e.target.value }))}
                    placeholder="City, Country"
                    className="w-full bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-xl px-4 py-3 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Learning Language</label>
                  <select 
                    value={draft.language} 
                    onChange={e => setDraft(p => ({ ...p, language: e.target.value }))} 
                    className="w-full bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-xl px-4 py-3 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                  >
                    <option value="">Select language...</option>
                    {LANGUAGES.map(l => <option key={l} value={l}>{l}</option>)}
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Level</label>
                  <select 
                    value={draft.level} 
                    onChange={e => setDraft(p => ({ ...p, level: e.target.value }))} 
                    className="w-full bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-xl px-4 py-3 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                  >
                    <option value="">Select level...</option>
                    {LEVELS.map(l => <option key={l} value={l}>{l}</option>)}
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Role</label>
                  <select 
                    value={draft.role} 
                    onChange={e => setDraft(p => ({ ...p, role: e.target.value }))} 
                    className="w-full bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-xl px-4 py-3 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                  >
                    <option value="Student">Student</option>
                    <option value="Premium Student">Premium Student</option>
                    <option value="Business Student">Business Student</option>
                    <option value="Tutor">Tutor</option>
                  </select>
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Bio</label>
                <textarea 
                  rows={4} 
                  value={draft.bio} 
                  onChange={e => setDraft(p => ({ ...p, bio: e.target.value }))} 
                  placeholder="Tell us about yourself, your learning goals, and interests..."
                  className="w-full bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-xl px-4 py-3 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all resize-none"
                />
              </div>
              
              <div className="flex gap-4 pt-4">
                <button 
                  type="button" 
                  onClick={() => setEditing(false)} 
                  className="flex-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 font-semibold py-3 rounded-xl hover:bg-gray-200 dark:hover:bg-gray-600 transition-all"
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold py-3 rounded-xl transition-all duration-200 hover:shadow-lg transform hover:scale-105"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <Footer />
    </>
  );
}