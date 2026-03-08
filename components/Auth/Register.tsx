
import React, { useState } from 'react';
import { UserRole } from '../../types';
import { ArrowLeft, UserPlus, UserCircle, GraduationCap } from 'lucide-react';

interface RegisterProps {
  onBack: () => void;
  onRegister: (user: Omit<User, 'id'>) => void;
}

const Register: React.FC<RegisterProps> = ({ onBack, onRegister }) => {
  const [role, setRole] = useState<UserRole>(UserRole.STUDENT);
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!firstName || !lastName || !email || !password) {
      setError('All fields are required');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters long');
      return;
    }

    const name = `${firstName} ${lastName}`;
    const avatar = name.split(' ').map(n => n[0]).join('').toUpperCase();

    onRegister({
      name,
      email,
      role,
      avatar,
      ...(role === UserRole.STUDENT && { enrolledCourses: [] })
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-6">
      <div className="max-w-md w-full bg-white p-8 rounded-3xl shadow-xl space-y-6">
        <button onClick={onBack} className="flex items-center text-sm font-semibold text-gray-500 hover:text-indigo-600 transition-colors">
          <ArrowLeft size={16} className="mr-1" /> Back to Login
        </button>

        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900">Create Account</h2>
          <p className="text-gray-500 text-sm mt-1">Join the future of smart learning</p>
        </div>

        <div className="flex bg-gray-100 p-1 rounded-2xl">
          <button 
            onClick={() => setRole(UserRole.STUDENT)}
            className={`flex-1 flex items-center justify-center space-x-2 py-2 text-sm font-bold rounded-xl transition-all ${role === UserRole.STUDENT ? 'bg-white shadow-sm text-indigo-600' : 'text-gray-500'}`}
          >
            <GraduationCap size={16} />
            <span>Student</span>
          </button>
          <button 
            onClick={() => setRole(UserRole.INSTRUCTOR)}
            className={`flex-1 flex items-center justify-center space-x-2 py-2 text-sm font-bold rounded-xl transition-all ${role === UserRole.INSTRUCTOR ? 'bg-white shadow-sm text-indigo-600' : 'text-gray-500'}`}
          >
            <UserCircle size={16} />
            <span>Instructor</span>
          </button>
        </div>

        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
          <div className="grid grid-cols-2 gap-4">
             <input type="text" placeholder="First Name" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none" />
             <input type="text" placeholder="Last Name" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none" />
          </div>
          <input type="email" placeholder="Email Address" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none" />
          <input type="password" placeholder="Password" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none" />
          <p className="text-[10px] text-gray-400 text-center px-4">
            By creating an account, you agree to our Terms of Service and Privacy Policy.
          </p>
          <button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-4 rounded-xl shadow-lg transition-all flex items-center justify-center space-x-2">
            <UserPlus size={20} />
            <span>Register Now</span>
          </button>
        </form>
      </div>
    </div>
  );
};

export default Register;
