
import React, { useState, useEffect, useRef } from 'react';
import { User, Course } from '../../types';
import { getTutorResponse } from '../../geminiService';
// Fixed: Added missing 'X' icon to the import list
import { Book, PlayCircle, Star, Award, MessageSquare, Send, Sparkles, TrendingUp, Clock, CheckCircle2, X, BookOpen, Target, Trophy } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

interface StudentDashboardProps {
  user: User;
  courses: Course[];
  setCourses: React.Dispatch<React.SetStateAction<Course[]>>;
}

const MOCK_COURSES: Course[] = [
  { id: 'c1', title: 'Advanced React Architecture', instructor: 'Sarah Drasner', description: 'Master deep React concepts.', thumbnail: 'https://picsum.photos/seed/react/400/250', category: 'Dev', rating: 4.8, studentsCount: 1200, modules: [] },
  { id: 'c2', title: 'Data Structures with Python', instructor: 'Linus Torvalds', description: 'Algorithms made simple.', thumbnail: 'https://picsum.photos/seed/algo/400/250', category: 'CS', rating: 4.9, studentsCount: 850, modules: [] },
  { id: 'c3', title: 'Introduction to AI Ethics', instructor: 'Fei-Fei Li', description: 'Learn about modern AI issues.', thumbnail: 'https://picsum.photos/seed/ai/400/250', category: 'AI', rating: 4.7, studentsCount: 450, modules: [] },
];

const PERFORMANCE_DATA = [
  { name: 'Mon', score: 65 },
  { name: 'Tue', score: 72 },
  { name: 'Wed', score: 68 },
  { name: 'Thu', score: 85 },
  { name: 'Fri', score: 82 },
  { name: 'Sat', score: 95 },
  { name: 'Sun', score: 92 },
];

const StudentDashboard: React.FC<StudentDashboardProps> = ({ user, courses, setCourses }) => {
  const [chatOpen, setChatOpen] = useState(false);
  const [messages, setMessages] = useState<{role: 'user' | 'ai', text: string}[]>([
    { role: 'ai', text: "Hello! I'm your AI Tutor. Need help with your courses?" }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [courseModalOpen, setCourseModalOpen] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;
    const userText = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userText }]);
    setLoading(true);

    const aiResponse = await getTutorResponse(userText);
    setMessages(prev => [...prev, { role: 'ai', text: aiResponse }]);
    setLoading(false);
  };

  const handleContinue = (course: Course) => {
    setSelectedCourse(course);
    setCourseModalOpen(true);
  };

  const enrolledCourses = courses.filter(course => user.enrolledCourses?.includes(course.id));
  const availableQuizzes = courses.flatMap(course => course.modules.filter(module => module.quiz).map(module => ({ ...module.quiz, courseTitle: course.title })));

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Stats Header */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: 'Active Courses', value: '3', icon: Book, color: 'text-blue-600', bg: 'bg-blue-100' },
          { label: 'Completed', value: '12', icon: CheckCircle2, color: 'text-green-600', bg: 'bg-green-100' },
          { label: 'Learning Streak', value: '8 Days', icon: TrendingUp, color: 'text-orange-600', bg: 'bg-orange-100' },
          { label: 'Study Time', value: '42h', icon: Clock, color: 'text-purple-600', bg: 'bg-purple-100' },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center space-x-4">
            <div className={`p-3 rounded-xl ${stat.bg} ${stat.color}`}>
              <stat.icon size={24} />
            </div>
            <div>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">{stat.label}</p>
              <h3 className="text-2xl font-bold text-gray-900">{stat.value}</h3>
            </div>
          </div>
        ))}
      </div>

      {/* Progress Section */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <h2 className="text-xl font-bold text-gray-900 mb-4">My Progress</h2>
        <div className="space-y-4">
          {enrolledCourses.map(course => (
            <div key={course.id} className="flex items-center justify-between">
              <div>
                <h3 className="font-bold">{course.title}</h3>
                <p className="text-sm text-gray-500">Progress: 50%</p>
              </div>
              <div className="w-24 h-2 bg-gray-200 rounded-full overflow-hidden">
                <div className="bg-indigo-500 h-full w-1/2"></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quizzes Section */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Available Quizzes</h2>
        <div className="space-y-4">
          {availableQuizzes.map(quiz => (
            <div key={quiz.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
              <div>
                <h3 className="font-bold">{quiz.courseTitle}</h3>
                <p className="text-sm text-gray-500">{quiz.questions.length} questions</p>
              </div>
              <button className="px-4 py-2 bg-indigo-600 text-white text-sm font-bold rounded-xl hover:bg-indigo-700">
                Take Quiz
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* My Courses Section */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <h2 className="text-xl font-bold text-gray-900 mb-4">My Courses</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {enrolledCourses.map(course => (
            <div key={course.id} className="p-4 bg-gray-50 rounded-xl">
              <h3 className="font-bold">{course.title}</h3>
              <p className="text-sm text-gray-500">{course.instructor}</p>
              <button onClick={() => handleContinue(course)} className="mt-2 px-4 py-2 bg-indigo-600 text-white text-sm font-bold rounded-xl hover:bg-indigo-700">
                Continue
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Course Catalog */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-gray-900">Recommended for You</h2>
            <button className="text-sm font-bold text-indigo-600 hover:underline">View All</button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {MOCK_COURSES.map(course => (
              <div key={course.id} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 group hover:shadow-md transition-all">
                <div className="relative h-44">
                  <img src={course.thumbnail} alt={course.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute top-3 left-3 bg-white/90 px-2 py-1 rounded-lg text-[10px] font-bold uppercase tracking-widest">{course.category}</div>
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-gray-900 mb-1 leading-tight">{course.title}</h3>
                  <p className="text-xs text-gray-500 mb-4">{course.instructor}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-1">
                      <Star size={14} className="text-yellow-400 fill-current" />
                      <span className="text-sm font-bold">{course.rating}</span>
                      <span className="text-xs text-gray-400">({course.studentsCount})</span>
                    </div>
                    <button onClick={() => handleContinue(course)} className="px-4 py-2 bg-indigo-600 text-white text-xs font-bold rounded-xl hover:bg-indigo-700 transition-colors flex items-center space-x-2">
                      <PlayCircle size={14} />
                      <span>Continue</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Learning Analytics */}
        <div className="space-y-6">
          <h2 className="text-xl font-bold text-gray-900">Weekly Performance</h2>
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 h-64">
             <ResponsiveContainer width="100%" height="100%">
               <LineChart data={PERFORMANCE_DATA}>
                 <CartesianGrid strokeDasharray="3 3" vertical={false} />
                 <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                 <YAxis hide />
                 <Tooltip />
                 <Line type="monotone" dataKey="score" stroke="#4f46e5" strokeWidth={3} dot={{ fill: '#4f46e5' }} />
               </LineChart>
             </ResponsiveContainer>
          </div>

          <div className="bg-indigo-600 rounded-2xl p-6 text-white shadow-xl shadow-indigo-200 relative overflow-hidden">
            <div className="relative z-10">
               <div className="flex items-center space-x-2 mb-2 text-indigo-100">
                  <Award size={18} />
                  <span className="text-xs font-bold uppercase tracking-widest">Upcoming Milestone</span>
               </div>
               <h4 className="text-lg font-bold mb-1">React Architect Certificate</h4>
               <p className="text-sm text-indigo-100 mb-4">Complete 2 more modules to unlock your credential.</p>
               <div className="w-full bg-indigo-400/30 h-2 rounded-full overflow-hidden">
                  <div className="bg-white h-full w-4/5"></div>
               </div>
            </div>
            <Sparkles className="absolute -bottom-4 -right-4 text-white/10 w-24 h-24" />
          </div>
        </div>
      </div>

      {/* Floating AI Chatbot Toggle */}
      <button 
        onClick={() => setChatOpen(true)}
        className="fixed bottom-8 right-8 w-16 h-16 bg-indigo-600 text-white rounded-2xl shadow-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all z-40 group"
      >
        <MessageSquare size={28} />
        <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full border-2 border-white animate-pulse"></span>
        <div className="absolute right-20 bg-gray-900 text-white text-xs py-2 px-3 rounded-xl whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
          Chat with AI Tutor
        </div>
      </button>

      {/* AI Tutor Panel */}
      {chatOpen && (
        <div className="fixed inset-0 md:inset-auto md:bottom-8 md:right-8 md:w-96 h-full md:h-[600px] bg-white md:rounded-3xl shadow-2xl z-50 flex flex-col border border-gray-100 overflow-hidden animate-in slide-in-from-bottom duration-300">
          <div className="p-4 bg-indigo-600 text-white flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-white/20 rounded-xl">
                <Sparkles size={18} />
              </div>
              <div>
                <h3 className="font-bold">EduSphere AI Tutor</h3>
                <p className="text-[10px] text-indigo-100">Always active for your success</p>
              </div>
            </div>
            <button onClick={() => setChatOpen(false)} className="p-2 hover:bg-white/10 rounded-lg">
              <X size={20} />
            </button>
          </div>

          <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-gray-50/50">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-3 rounded-2xl text-sm shadow-sm ${msg.role === 'user' ? 'bg-indigo-600 text-white rounded-tr-none' : 'bg-white text-gray-800 rounded-tl-none border border-gray-100'}`}>
                  {msg.text}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="bg-white p-3 rounded-2xl text-sm shadow-sm rounded-tl-none border border-gray-100 flex space-x-2">
                  <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce delay-100"></div>
                  <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce delay-200"></div>
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          <div className="p-4 border-t border-gray-100 bg-white">
            <div className="relative">
              <input 
                type="text" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask your tutor anything..."
                className="w-full pl-4 pr-12 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
              />
              <button 
                onClick={handleSend}
                disabled={!input.trim()}
                className="absolute right-2 top-2 p-2 text-indigo-600 hover:bg-indigo-50 rounded-lg disabled:opacity-50"
              >
                <Send size={18} />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Course Modal */}
      {courseModalOpen && selectedCourse && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200 flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-900">{selectedCourse.title}</h2>
              <button onClick={() => setCourseModalOpen(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                <X size={24} />
              </button>
            </div>
            <div className="p-6">
              <p className="text-gray-600 mb-6">{selectedCourse.description}</p>
              <div className="space-y-4">
                {selectedCourse.modules.map((module, index) => (
                  <div key={module.id} className="border border-gray-200 rounded-xl p-4">
                    <h3 className="font-bold text-lg mb-2">{module.title}</h3>
                    <p className="text-gray-600 mb-4">{module.content}</p>
                    {module.videoUrl && (
                      <div className="mb-4">
                        <video controls className="w-full rounded-lg">
                          <source src={module.videoUrl} type="video/mp4" />
                        </video>
                      </div>
                    )}
                    {module.quiz && (
                      <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">
                        Take Quiz
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StudentDashboard;
