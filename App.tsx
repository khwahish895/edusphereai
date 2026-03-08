
import React, { useState, useEffect } from 'react';
import { User, UserRole, Course, SystemSettings } from './types';
import Login from './components/Auth/Login';
import Register from './components/Auth/Register';
import StudentDashboard from './components/Dashboard/StudentDashboard';
import InstructorDashboard from './components/Dashboard/InstructorDashboard';
import AdminDashboard from './components/Dashboard/AdminDashboard';
import Sidebar from './components/Sidebar';
import { Layout, LogOut, BookOpen, GraduationCap, UserCheck, Settings, MessageSquare, Menu, X } from 'lucide-react';

const MOCK_COURSES: Course[] = [
  {
    id: 'c1',
    title: 'Advanced React Architecture',
    instructor: 'Sarah Drasner',
    description: 'Master deep React concepts.',
    thumbnail: 'https://picsum.photos/seed/react/400/250',
    category: 'Dev',
    rating: 4.8,
    studentsCount: 1200,
    status: 'Active',
    modules: [
      {
        id: 'm1',
        title: 'Introduction to React Hooks',
        content: 'Learn about useState, useEffect, and other hooks.',
        videoUrl: 'https://example.com/video1',
        quiz: {
          id: 'q1',
          questions: [
            {
              id: 'q1',
              text: 'What is a React Hook?',
              options: ['A function that lets you use state and other React features', 'A component', 'A prop'],
              correctAnswer: 0
            }
          ]
        }
      },
      {
        id: 'm2',
        title: 'Advanced State Management',
        content: 'Using Context and Reducer for complex state.',
        videoUrl: 'https://example.com/video2'
      }
    ]
  },
  {
    id: 'c2',
    title: 'Data Structures with Python',
    instructor: 'Linus Torvalds',
    description: 'Algorithms made simple.',
    thumbnail: 'https://picsum.photos/seed/algo/400/250',
    category: 'CS',
    rating: 4.9,
    studentsCount: 850,
    status: 'Active',
    modules: [
      {
        id: 'm3',
        title: 'Arrays and Lists',
        content: 'Understanding basic data structures.',
        quiz: {
          id: 'q2',
          questions: [
            {
              id: 'q2',
              text: 'What is an array?',
              options: ['A collection of items', 'A single item', 'A function'],
              correctAnswer: 0
            }
          ]
        }
      }
    ]
  },
  {
    id: 'c3',
    title: 'Introduction to AI Ethics',
    instructor: 'Fei-Fei Li',
    description: 'Learn about modern AI issues.',
    thumbnail: 'https://picsum.photos/seed/ai/400/250',
    category: 'AI',
    rating: 4.7,
    studentsCount: 450,
    status: 'Active',
    modules: [
      {
        id: 'm4',
        title: 'Bias in AI',
        content: 'Understanding and mitigating bias.',
        quiz: {
          id: 'q3',
          questions: [
            {
              id: 'q3',
              text: 'What is AI bias?',
              options: ['Unfair prejudice in AI systems', 'AI being smart', 'AI being slow'],
              correctAnswer: 0
            }
          ]
        }
      }
    ]
  }
];

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [view, setView] = useState<'LOGIN' | 'REGISTER' | 'DASHBOARD'>('LOGIN');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [registeredUsers, setRegisteredUsers] = useState<User[]>([]);
  const [courses, setCourses] = useState<Course[]>([]);
  const [systemSettings, setSystemSettings] = useState<SystemSettings>({
    cloudBackups: true,
    threatMonitoring: true,
    identityVault: true,
    rateLimiting: true,
  });

  useEffect(() => {
    const storedUsers = localStorage.getItem('registeredUsers');
    if (storedUsers) {
      setRegisteredUsers(JSON.parse(storedUsers));
    }
    const storedCourses = localStorage.getItem('courses');
    if (storedCourses) {
      setCourses(JSON.parse(storedCourses));
    } else {
      setCourses(MOCK_COURSES);
      localStorage.setItem('courses', JSON.stringify(MOCK_COURSES));
    }
    const storedSettings = localStorage.getItem('systemSettings');
    if (storedSettings) {
      setSystemSettings(JSON.parse(storedSettings));
    }
  }, []);

  const handleRegister = (newUser: Omit<User, 'id'>) => {
    const userWithId = { ...newUser, id: Date.now().toString() };
    const updatedUsers = [...registeredUsers, userWithId];
    setRegisteredUsers(updatedUsers);
    localStorage.setItem('registeredUsers', JSON.stringify(updatedUsers));
    setUser(userWithId);
    setView('DASHBOARD');
  };

  const handleLogin = (loggedInUser: User) => {
    setUser(loggedInUser);
    setView('DASHBOARD');
  };

  const handleLogout = () => {
    setUser(null);
    setView('LOGIN');
  };

  if (view === 'LOGIN') return <Login onLogin={handleLogin} onSwitch={() => setView('REGISTER')} registeredUsers={registeredUsers} />;
  if (view === 'REGISTER') return <Register onBack={() => setView('LOGIN')} onRegister={handleRegister} />;

  return (
    <div className="flex min-h-screen bg-gray-50 overflow-hidden">
      {/* Sidebar Navigation */}
      <Sidebar 
        role={user?.role || UserRole.STUDENT} 
        isOpen={sidebarOpen} 
        onClose={() => setSidebarOpen(false)} 
        onLogout={handleLogout}
        userName={user?.name || "User"}
      />

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6 sticky top-0 z-10">
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-2 hover:bg-gray-100 rounded-lg">
            {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
          <div className="flex items-center space-x-4">
            <span className="text-sm font-medium text-gray-700">Welcome, {user?.name}</span>
            <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center text-white font-bold">
              {user?.name[0]}
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-4 md:p-8">
          {user?.role === UserRole.STUDENT && <StudentDashboard user={user} courses={courses} setCourses={setCourses} />}
          {user?.role === UserRole.INSTRUCTOR && <InstructorDashboard user={user} courses={courses} setCourses={setCourses} />}
          {user?.role === UserRole.ADMIN && <AdminDashboard user={user} registeredUsers={registeredUsers} setRegisteredUsers={setRegisteredUsers} systemSettings={systemSettings} setSystemSettings={setSystemSettings} />}
        </div>
      </main>
    </div>
  );
};

export default App;
