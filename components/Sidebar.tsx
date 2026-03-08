
import React from 'react';
import { UserRole } from '../types';
import { Layout, BookOpen, GraduationCap, UserCheck, Settings, LogOut, BarChart3, Users, PlayCircle, ClipboardCheck } from 'lucide-react';

interface SidebarProps {
  role: UserRole;
  isOpen: boolean;
  onClose: () => void;
  onLogout: () => void;
  userName: string;
}

const Sidebar: React.FC<SidebarProps> = ({ role, isOpen, onLogout, userName }) => {
  const menuItems = {
    [UserRole.STUDENT]: [
      { icon: Layout, label: 'Overview' },
      { icon: BookOpen, label: 'My Courses' },
      { icon: ClipboardCheck, label: 'Quizzes' },
      { icon: BarChart3, label: 'Progress' },
    ],
    [UserRole.INSTRUCTOR]: [
      { icon: Layout, label: 'Dashboard' },
      { icon: PlayCircle, label: 'Courses' },
      { icon: Users, label: 'Students' },
      { icon: BarChart3, label: 'Analytics' },
    ],
    [UserRole.ADMIN]: [
      { icon: Layout, label: 'Platform Summary' },
      { icon: Users, label: 'User Management' },
      { icon: UserCheck, label: 'Instructor Verification' },
      { icon: Settings, label: 'System Settings' },
    ],
  };

  return (
    <aside className={`${isOpen ? 'w-64' : 'w-0'} bg-gray-900 text-white flex flex-col sidebar-transition overflow-hidden`}>
      <div className="p-6 flex items-center space-x-3">
        <div className="w-10 h-10 bg-indigo-500 rounded-lg flex items-center justify-center font-black text-xl">E</div>
        <h1 className="text-xl font-bold tracking-tight whitespace-nowrap">EduSphere AI</h1>
      </div>

      <nav className="flex-1 mt-6 px-4 space-y-2">
        {menuItems[role].map((item, idx) => (
          <button
            key={idx}
            className="w-full flex items-center space-x-3 px-4 py-3 text-gray-400 hover:text-white hover:bg-white/10 rounded-xl transition-all group"
          >
            <item.icon size={20} className="group-hover:scale-110 transition-transform" />
            <span className="font-medium whitespace-nowrap">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-white/10">
        <button
          onClick={onLogout}
          className="w-full flex items-center space-x-3 px-4 py-3 text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-xl transition-all"
        >
          <LogOut size={20} />
          <span className="font-medium whitespace-nowrap">Logout</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
