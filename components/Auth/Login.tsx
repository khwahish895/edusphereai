
import React, { useState } from 'react';
import { User, UserRole } from '../../types';
// Fixed: Added missing 'Shield' icon to the import list
import { LogIn, Shield, ShieldAlert, GraduationCap, Briefcase, Eye, EyeOff, Sparkles } from 'lucide-react';

interface LoginProps {
  onLogin: (user: User) => void;
  onSwitch: () => void;
  registeredUsers: User[];
}

const Login: React.FC<LoginProps> = ({ onLogin, onSwitch, registeredUsers }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (!email || !password) {
      setError("Credentials are required to access the terminal.");
      return;
    }

    setLoading(true);

    // Simulate network delay for "professional" feel
    setTimeout(() => {
      // Check registered users first
      const registeredUser = registeredUsers.find(u => u.email === email);
      if (registeredUser) {
        onLogin(registeredUser);
        setLoading(false);
        return;
      }

      // Fallback to demo users
      let mockUser: User;
      if (email === 'admin@edusphere.com') {
        mockUser = { id: 'admin1', name: 'Elite Administrator', email, role: UserRole.ADMIN, avatar: 'A' };
      } else if (email === 'instructor@edusphere.com') {
        mockUser = { id: 'inst1', name: 'Dr. John Smith', email, role: UserRole.INSTRUCTOR, avatar: 'J' };
      } else {
        mockUser = { id: 'std1', name: 'Demo Student', email, role: UserRole.STUDENT, avatar: 'D', enrolledCourses: ['c1'] };
      }

      onLogin(mockUser);
      setLoading(false);
    }, 1200);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F8F9FE] p-6 selection:bg-indigo-100">
      <div className="max-w-[480px] w-full bg-white p-10 md:p-14 rounded-[3rem] shadow-[0_32px_64px_-16px_rgba(0,0,0,0.08)] border border-gray-100 space-y-10 relative overflow-hidden">
        {/* Aesthetic background glow */}
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-indigo-500/5 blur-[80px] rounded-full"></div>
        <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-purple-500/5 blur-[80px] rounded-full"></div>

        <div className="text-center relative">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-indigo-600 rounded-[2rem] text-white shadow-2xl shadow-indigo-200 mb-8 transform hover:scale-105 transition-transform duration-500">
            <GraduationCap size={44} />
          </div>
          <h2 className="text-4xl font-black text-gray-900 tracking-tight leading-tight">Welcome to EduSphere</h2>
          <p className="mt-3 text-gray-500 font-medium">The intelligent operating system for learning.</p>
        </div>

        <form className="space-y-7 relative" onSubmit={handleSubmit}>
          {error && (
            <div className="bg-red-50 text-red-600 p-4 rounded-2xl text-sm font-bold flex items-center gap-3 border border-red-100 animate-in fade-in slide-in-from-top-2">
              <ShieldAlert size={18} />
              <span>{error}</span>
            </div>
          )}
          
          <div className="space-y-5">
            <div>
              <label className="block text-[11px] font-black text-gray-400 uppercase tracking-[0.15em] mb-2 px-1">Identity (Email)</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-5 py-4 bg-gray-50/50 border border-gray-100 rounded-2xl focus:ring-4 focus:ring-indigo-50 focus:bg-white focus:border-indigo-200 outline-none transition-all font-medium text-gray-900 placeholder:text-gray-300"
                placeholder="identity@edusphere.io"
              />
            </div>
            <div className="relative">
              <label className="block text-[11px] font-black text-gray-400 uppercase tracking-[0.15em] mb-2 px-1">Security Key (Password)</label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-5 py-4 bg-gray-50/50 border border-gray-100 rounded-2xl focus:ring-4 focus:ring-indigo-50 focus:bg-white focus:border-indigo-200 outline-none transition-all font-medium text-gray-900 placeholder:text-gray-300"
                  placeholder="••••••••••••"
                />
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-indigo-600 p-1 rounded-lg transition-colors"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-400 text-white font-black py-4 px-6 rounded-2xl shadow-xl shadow-indigo-100 transform transition-all active:scale-95 flex items-center justify-center gap-3 group overflow-hidden"
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
            ) : (
              <>
                <LogIn size={20} className="group-hover:translate-x-1 transition-transform" />
                <span>Initialize Session</span>
              </>
            )}
          </button>
        </form>

        <div className="space-y-8 relative">
          <div className="flex items-center justify-center gap-4 text-sm font-bold">
            <button onClick={onSwitch} className="text-indigo-600 hover:text-indigo-700 transition-colors">
              New to EduSphere? Apply for Access
            </button>
          </div>
          
          <div className="pt-8 border-t border-gray-50">
             <div className="text-center text-[11px] text-gray-400 font-black uppercase tracking-[0.2em] mb-6">Demo Environments</div>
             <div className="grid grid-cols-2 gap-4">
               <button 
                type="button"
                onClick={() => { setEmail('admin@edusphere.com'); setPassword('demo123'); }} 
                className="group p-4 bg-gray-50 rounded-[1.5rem] text-left hover:bg-indigo-50 transition-all border border-transparent hover:border-indigo-100"
               >
                 <Shield className="text-indigo-600 mb-2 group-hover:scale-110 transition-transform" size={20} />
                 <div className="text-xs font-black text-gray-900 uppercase tracking-wider">Admin Portal</div>
                 <div className="text-[10px] text-gray-400 font-bold mt-1">Full control mode</div>
               </button>
               <button 
                type="button"
                onClick={() => { setEmail('instructor@edusphere.com'); setPassword('demo123'); }} 
                className="group p-4 bg-gray-50 rounded-[1.5rem] text-left hover:bg-indigo-50 transition-all border border-transparent hover:border-indigo-100"
               >
                 <Briefcase className="text-blue-600 mb-2 group-hover:scale-110 transition-transform" size={20} />
                 <div className="text-xs font-black text-gray-900 uppercase tracking-wider">Instructor</div>
                 <div className="text-[10px] text-gray-400 font-bold mt-1">Course management</div>
               </button>
             </div>
             <button 
                type="button"
                onClick={() => { setEmail('student@edusphere.com'); setPassword('demo123'); }} 
                className="w-full mt-4 group p-4 bg-gray-50 rounded-[1.5rem] text-left hover:bg-emerald-50 transition-all border border-transparent hover:border-emerald-100 flex items-center justify-between"
               >
                 <div className="flex items-center gap-3">
                   <GraduationCap className="text-emerald-600 group-hover:scale-110 transition-transform" size={20} />
                   <div>
                     <div className="text-xs font-black text-gray-900 uppercase tracking-wider">Student Experience</div>
                     <div className="text-[10px] text-gray-400 font-bold mt-0.5">Learn with AI Tutor</div>
                   </div>
                 </div>
                 <Sparkles size={16} className="text-emerald-400 animate-pulse" />
               </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
