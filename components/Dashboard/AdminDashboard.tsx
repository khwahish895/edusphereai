
import React, { useState } from 'react';
import { User, UserRole, VerificationStatus } from '../../types';
// Fixed: Added missing 'Users' and 'BarChart3' icons to the import list
import { 
  Shield, UserCheck, Settings, AlertCircle, Search, Filter, 
  Trash2, Edit3, Check, X, ShieldCheck, Mail, Calendar, 
  Download, MoreHorizontal, UserPlus, ArrowUpRight, Activity,
  Users, BarChart3
} from 'lucide-react';

interface AdminDashboardProps {
  user: User;
  registeredUsers: User[];
  setRegisteredUsers: React.Dispatch<React.SetStateAction<User[]>>;
  systemSettings: { cloudBackups: boolean; threatMonitoring: boolean; identityVault: boolean; rateLimiting: boolean; };
  setSystemSettings: React.Dispatch<React.SetStateAction<{ cloudBackups: boolean; threatMonitoring: boolean; identityVault: boolean; rateLimiting: boolean; }>>;
}

const MOCK_USERS: User[] = [
  { id: '1', name: 'Alice Johnson', email: 'alice@example.com', password: 'password', role: UserRole.STUDENT, avatar: 'AJ', enrolledCourses: ['c1', 'c2'], performance: 88 },
  { id: '2', name: 'Dr. Robert Smith', email: 'robert.s@university.edu', password: 'password', role: UserRole.INSTRUCTOR, avatar: 'RS' },
  { id: '3', name: 'Charlie Davis', email: 'charlie.d@gmail.com', password: 'password', role: UserRole.STUDENT, avatar: 'CD', enrolledCourses: ['c1'], performance: 72 },
  { id: '4', name: 'Admin User', email: 'admin@edusphere.io', password: 'admin', role: UserRole.ADMIN, avatar: 'AU' },
  { id: '5', name: 'Elena Rodriguez', email: 'elena.r@design.com', password: 'password', role: UserRole.INSTRUCTOR, avatar: 'ER' },
  { id: '6', name: 'Marcus Chen', email: 'marcus.c@tech.com', password: 'password', role: UserRole.STUDENT, avatar: 'MC', enrolledCourses: ['c3'], performance: 95 },
];

const AdminDashboard: React.FC<AdminDashboardProps> = ({ user }) => {
  const [activeTab, setActiveTab] = useState<'USERS' | 'VERIFICATION' | 'SYSTEM'>('USERS');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  const filteredUsers = MOCK_USERS.filter(u => 
    u.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    u.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    u.role.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-12">
      {/* Top Header Section */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-1">
          <h1 className="text-3xl font-black text-gray-900 tracking-tight">Executive Control</h1>
          <p className="text-gray-500 font-medium">Manage the EduSphere ecosystem and infrastructure.</p>
        </div>
        
        <div className="flex items-center gap-3 p-1.5 bg-white border border-gray-200 rounded-2xl shadow-sm">
          {(['USERS', 'VERIFICATION', 'SYSTEM'] as const).map(tab => (
             <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-5 py-2.5 text-xs font-bold rounded-xl transition-all flex items-center gap-2 ${
                activeTab === tab 
                ? 'bg-indigo-600 text-white shadow-md' 
                : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
              }`}
             >
               {tab === 'USERS' && <Users size={14} />}
               {tab === 'VERIFICATION' && <UserCheck size={14} />}
               {tab === 'SYSTEM' && <Settings size={14} />}
               {tab}
             </button>
          ))}
        </div>
      </div>

      {activeTab === 'USERS' && (
        <div className="space-y-6">
          {/* Quick Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-blue-50 text-blue-600 rounded-2xl"><Users size={24} /></div>
                <div className="text-green-500 bg-green-50 px-2 py-1 rounded-lg text-xs font-bold flex items-center">
                  <ArrowUpRight size={14} className="mr-1" /> +14%
                </div>
              </div>
              <h4 className="text-gray-500 text-sm font-bold uppercase tracking-wider">Total Active Users</h4>
              <p className="text-3xl font-black text-gray-900 mt-1">1,284</p>
            </div>
            <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-purple-50 text-purple-600 rounded-2xl"><Shield size={24} /></div>
                <div className="text-indigo-500 bg-indigo-50 px-2 py-1 rounded-lg text-xs font-bold flex items-center">
                  Live
                </div>
              </div>
              <h4 className="text-gray-500 text-sm font-bold uppercase tracking-wider">Instructors</h4>
              <p className="text-3xl font-black text-gray-900 mt-1">42</p>
            </div>
            <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-orange-50 text-orange-600 rounded-2xl"><Activity size={24} /></div>
                <div className="text-orange-500 bg-orange-50 px-2 py-1 rounded-lg text-xs font-bold flex items-center">
                  Peak Today
                </div>
              </div>
              <h4 className="text-gray-500 text-sm font-bold uppercase tracking-wider">Daily Sessions</h4>
              <p className="text-3xl font-black text-gray-900 mt-1">892</p>
            </div>
          </div>

          <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden">
            <div className="p-6 md:p-8 border-b border-gray-50 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-gray-50/30">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <input 
                  type="text" 
                  placeholder="Filter users by name or email..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-white border border-gray-200 rounded-2xl outline-none focus:ring-4 focus:ring-indigo-50 transition-all text-sm font-medium"
                />
              </div>
              <div className="flex items-center gap-3">
                <button className="flex items-center gap-2 px-5 py-3 bg-white border border-gray-200 text-gray-700 rounded-2xl text-sm font-bold hover:bg-gray-50 transition-all">
                  <Download size={18} />
                  <span>Export</span>
                </button>
                <button className="flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded-2xl text-sm font-bold hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-100">
                  <UserPlus size={18} />
                  <span>New User</span>
                </button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-gray-50">
                    <th className="px-8 py-5 text-[11px] font-black text-gray-400 uppercase tracking-[0.2em]">Profile</th>
                    <th className="px-8 py-5 text-[11px] font-black text-gray-400 uppercase tracking-[0.2em]">Access Level</th>
                    <th className="px-8 py-5 text-[11px] font-black text-gray-400 uppercase tracking-[0.2em]">Status</th>
                    <th className="px-8 py-5 text-[11px] font-black text-gray-400 uppercase tracking-[0.2em]">Last Seen</th>
                    <th className="px-8 py-5 text-[11px] font-black text-gray-400 uppercase tracking-[0.2em] text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {filteredUsers.map(u => (
                    <tr 
                      key={u.id} 
                      className={`hover:bg-indigo-50/30 transition-all cursor-pointer group ${selectedUser?.id === u.id ? 'bg-indigo-50/50' : ''}`}
                      onClick={() => setSelectedUser(u)}
                    >
                      <td className="px-8 py-5">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-black text-lg shadow-inner">
                            {u.avatar}
                          </div>
                          <div>
                            <div className="font-bold text-gray-900 leading-tight">{u.name}</div>
                            <div className="text-xs text-gray-500 font-medium">{u.email}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-8 py-5">
                        <div className={`inline-flex items-center px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest ${
                          u.role === UserRole.ADMIN ? 'bg-purple-100 text-purple-700' : 
                          u.role === UserRole.INSTRUCTOR ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-600'
                        }`}>
                          {u.role === UserRole.ADMIN && <Shield size={10} className="mr-1.5" />}
                          {u.role}
                        </div>
                      </td>
                      <td className="px-8 py-5">
                        <div className="flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                          <span className="text-xs font-bold text-emerald-600">Active Now</span>
                        </div>
                      </td>
                      <td className="px-8 py-5">
                         <div className="text-xs text-gray-500 font-medium flex items-center">
                           <Calendar size={12} className="mr-2 text-gray-400" /> Today, 2:45 PM
                         </div>
                      </td>
                      <td className="px-8 py-5">
                        <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                           <button className="p-2.5 bg-white border border-gray-200 text-gray-600 hover:text-indigo-600 hover:border-indigo-200 rounded-xl transition-all shadow-sm">
                             <Edit3 size={16} />
                           </button>
                           <button className="p-2.5 bg-white border border-gray-200 text-gray-600 hover:text-red-600 hover:border-red-200 rounded-xl transition-all shadow-sm">
                             <Trash2 size={16} />
                           </button>
                           <button className="p-2.5 bg-white border border-gray-200 text-gray-600 hover:bg-gray-50 rounded-xl transition-all shadow-sm">
                             <MoreHorizontal size={16} />
                           </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {filteredUsers.length === 0 && (
                <div className="p-20 text-center">
                  <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Search className="text-gray-300" size={32} />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900">No users found</h3>
                  <p className="text-gray-500 text-sm">Try adjusting your search filters.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'VERIFICATION' && (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {[1, 2, 3].map(i => (
            <div key={i} className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all group">
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center font-black text-xl">
                    {i === 1 ? 'DR' : i === 2 ? 'MP' : 'AK'}
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-lg">
                      {i === 1 ? 'Dr. Sarah Vance' : i === 2 ? 'Mark Peterson' : 'Asha Kumar'}
                    </h4>
                    <p className="text-xs text-indigo-600 font-bold tracking-widest uppercase">Ph.D Robotics</p>
                  </div>
                </div>
                <div className="p-2 bg-orange-50 text-orange-500 rounded-xl">
                  <AlertCircle size={20} />
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="p-4 bg-gray-50 rounded-2xl space-y-2">
                  <div className="flex justify-between text-[10px] font-black text-gray-400 uppercase tracking-widest">
                    <span>Credential Check</span>
                    <span className="text-emerald-500">85% Match</span>
                  </div>
                  <div className="h-1.5 w-full bg-gray-200 rounded-full overflow-hidden">
                    <div className="h-full bg-indigo-500 w-[85%]"></div>
                  </div>
                </div>
                
                <p className="text-sm text-gray-500 leading-relaxed font-medium">
                  Applied for "Advanced Machine Learning" instructor. Academic credentials verified via LinkedIn and University Portal.
                </p>
                
                <div className="flex items-center gap-3 pt-2">
                  <button className="flex-1 bg-indigo-600 text-white text-sm font-bold py-3.5 rounded-2xl hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100 flex items-center justify-center gap-2">
                    <Check size={18} /> Approve
                  </button>
                  <button className="flex-1 bg-white border border-gray-200 text-gray-600 text-sm font-bold py-3.5 rounded-2xl hover:bg-gray-50 transition-all flex items-center justify-center gap-2">
                    <X size={18} /> Reject
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'SYSTEM' && (
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
           <div className="xl:col-span-2 bg-white p-10 rounded-[3rem] border border-gray-100 shadow-sm space-y-10">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="p-4 bg-indigo-600 text-white rounded-2xl shadow-lg shadow-indigo-100">
                    <ShieldCheck size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-black text-gray-900">Security Architecture</h3>
                    <p className="text-sm text-gray-500 font-medium">Infrastructure & protection settings</p>
                  </div>
                </div>
                <button className="p-3 text-gray-400 hover:text-indigo-600 transition-colors">
                  <MoreHorizontal size={24} />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  { label: 'Cloud Backups', desc: 'Real-time delta sync enabled', icon: Download },
                  { label: 'Threat Monitoring', desc: 'WAF Active on all endpoints', icon: Shield },
                  { label: 'Identity Vault', desc: 'Zero-trust auth enforced', icon: UserCheck },
                  { label: 'Rate Limiting', desc: 'Enterprise tier active', icon: Activity },
                ].map((conf, i) => (
                  <div key={i} className="p-6 bg-gray-50 rounded-3xl flex items-center justify-between border border-transparent hover:border-indigo-100 transition-all group cursor-pointer">
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-white text-indigo-600 rounded-xl shadow-sm group-hover:scale-110 transition-transform">
                        <conf.icon size={20} />
                      </div>
                      <div>
                        <h5 className="text-sm font-bold text-gray-900">{conf.label}</h5>
                        <p className="text-[11px] text-gray-400 font-medium mt-0.5">{conf.desc}</p>
                      </div>
                    </div>
                    <div className="w-12 h-7 bg-indigo-600 rounded-full relative shadow-inner">
                       <div className="absolute right-1 top-1 w-5 h-5 bg-white rounded-full shadow-sm"></div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-8 bg-indigo-50/50 rounded-3xl border border-indigo-100 flex flex-col md:flex-row items-center justify-between gap-6">
                <div>
                  <h4 className="font-bold text-indigo-900">Platform Kernel Update Available</h4>
                  <p className="text-sm text-indigo-700/70 mt-1">v4.2.1-stable brings 20% faster course processing.</p>
                </div>
                <button className="w-full md:w-auto px-8 py-4 bg-indigo-600 text-white font-black text-sm rounded-2xl hover:bg-indigo-700 shadow-xl shadow-indigo-200 transition-all flex items-center justify-center gap-3">
                  <Settings size={20} />
                  Deploy Update
                </button>
              </div>
           </div>

           <div className="bg-gray-900 rounded-[3rem] p-10 text-white relative overflow-hidden flex flex-col justify-between">
             <div className="relative z-10">
               <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mb-8 border border-white/10">
                 <BarChart3 className="text-indigo-400" size={32} />
               </div>
               <h3 className="font-black text-3xl mb-4 leading-tight">Insight<br/>Intelligence</h3>
               <p className="text-gray-400 text-sm mb-8 leading-relaxed font-medium">
                 Proprietary analytics engine tracking student dropout prediction and content velocity.
               </p>
               
               <div className="space-y-4 mb-10">
                 <div className="flex justify-between text-xs font-bold uppercase tracking-widest text-indigo-400">
                   <span>Server Load</span>
                   <span>24%</span>
                 </div>
                 <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full bg-indigo-500 w-[24%]"></div>
                 </div>
               </div>
               
               <button className="w-full bg-indigo-600 text-white font-bold py-4 rounded-2xl text-sm hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-900">
                 Open Analytics Portal
               </button>
             </div>
             
             {/* Abstract background elements */}
             <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-indigo-500/20 blur-[100px] rounded-full"></div>
             <div className="absolute -top-10 -left-10 w-48 h-48 bg-purple-500/10 blur-[80px] rounded-full"></div>
           </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
