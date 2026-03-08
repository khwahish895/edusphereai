
import React, { useState } from 'react';
import { User, Course } from '../../types';
import { Plus, Users, BarChart2, Video, FileText, ChevronRight, MoreVertical, X, Edit, Trash } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, LineChart, Line } from 'recharts';

interface InstructorDashboardProps {
  user: User;
}

const ENROLLMENT_DATA = [
  { name: 'Jan', value: 400 },
  { name: 'Feb', value: 300 },
  { name: 'Mar', value: 600 },
  { name: 'Apr', value: 800 },
  { name: 'May', value: 1200 },
  { name: 'Jun', value: 1500 },
];

const COLORS = ['#4f46e5', '#818cf8', '#c7d2fe', '#6366f1', '#4338ca', '#3730a3'];

const InstructorDashboard: React.FC<InstructorDashboardProps> = ({ user }) => {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Instructor Dashboard</h1>
          <p className="text-gray-500 text-sm">Create, manage and analyze your teaching performance.</p>
        </div>
        <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-2xl font-bold shadow-lg shadow-indigo-200 transition-all flex items-center justify-center space-x-2">
          <Plus size={20} />
          <span>Create New Course</span>
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: 'Total Students', value: '4,281', icon: Users, sub: '+12% from last month' },
          { label: 'Revenue (MTD)', value: '$12,450', icon: BarChart2, sub: '+5% from last month' },
          { label: 'Avg Rating', value: '4.85', icon: FileText, sub: 'Based on 892 reviews' },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-4">
               <div className="p-3 bg-gray-50 rounded-xl text-indigo-600">
                 <stat.icon size={22} />
               </div>
               <button className="text-gray-400 hover:text-gray-600"><MoreVertical size={16} /></button>
            </div>
            <h3 className="text-gray-400 text-xs font-bold uppercase tracking-wider">{stat.label}</h3>
            <div className="flex items-baseline space-x-2 mt-1">
              <span className="text-3xl font-bold text-gray-900">{stat.value}</span>
            </div>
            <p className="text-xs text-green-600 font-medium mt-2">{stat.sub}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Performance Chart */}
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex flex-col">
          <div className="flex items-center justify-between mb-8">
            <h3 className="font-bold text-gray-900">Student Enrollment Growth</h3>
            <select className="bg-gray-50 border-none rounded-lg text-xs font-bold px-3 py-2 outline-none">
               <option>Last 6 Months</option>
               <option>Last Year</option>
            </select>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={ENROLLMENT_DATA}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis hide />
                <Tooltip />
                <Bar dataKey="value" radius={[8, 8, 0, 0]}>
                  {ENROLLMENT_DATA.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Course List */}
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
          <h3 className="font-bold text-gray-900 mb-6">Your Active Courses</h3>
          <div className="space-y-4">
            {[
              { title: 'Modern Web Performance', students: 1200, status: 'Active', color: 'bg-green-500' },
              { title: 'UI/UX Fundamentals', students: 850, status: 'Draft', color: 'bg-gray-400' },
              { title: 'Advanced CSS Animation', students: 430, status: 'Review', color: 'bg-orange-400' },
            ].map((course, i) => (
              <div key={i} className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl group hover:bg-gray-100 transition-colors cursor-pointer">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-indigo-600">
                    <Video size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-sm">{course.title}</h4>
                    <p className="text-xs text-gray-500">{course.students} Students</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-1">
                    <div className={`w-2 h-2 rounded-full ${course.color}`}></div>
                    <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">{course.status}</span>
                  </div>
                  <ChevronRight size={18} className="text-gray-400 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-6 text-sm font-bold text-indigo-600 hover:bg-indigo-50 py-3 rounded-xl transition-all">
            Manage All Courses
          </button>
        </div>
      </div>
    </div>
  );
};

export default InstructorDashboard;
