
export enum UserRole {
  STUDENT = 'STUDENT',
  INSTRUCTOR = 'INSTRUCTOR',
  ADMIN = 'ADMIN'
}

export enum VerificationStatus {
  PENDING = 'PENDING',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED'
}

export interface User {
  id: string;
  name: string;
  email: string;
  password?: string;
  role: UserRole;
  avatar: string;
  enrolledCourses?: string[];
  performance?: number;
  verificationStatus?: VerificationStatus;
}

export interface Course {
  id: string;
  title: string;
  instructor: string;
  description: string;
  thumbnail: string;
  category: string;
  rating: number;
  studentsCount: number;
  modules: Module[];
  status?: 'Active' | 'Draft' | 'Review';
}

export interface Module {
  id: string;
  title: string;
  content: string;
  videoUrl?: string;
  quiz?: Quiz;
}

export interface Quiz {
  id: string;
  questions: Question[];
}

export interface Question {
  id: string;
  text: string;
  options: string[];
  correctAnswer: number;
}

export interface SystemSettings {
  cloudBackups: boolean;
  threatMonitoring: boolean;
  identityVault: boolean;
  rateLimiting: boolean;
}
