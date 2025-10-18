import mongoose from 'mongoose';

// User Schema
const userSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  phone: { type: String },
  educationLevel: {
    type: String,
    enum: ['High School', 'Diploma', 'Bachelor', 'Master', 'PhD'],
    default: 'Bachelor'
  },
  preferredSector: {
    type: String,
    enum: ['IT', 'Engineering', 'Healthcare', 'Education', 'Finance', 'Agriculture', 'Arts'],
    default: 'IT'
  },
  location: { type: String, required: true },
  skills: [{ type: String }],
  interests: [{ type: String }],
  walletAddress: { type: String },
  language: { type: String, default: 'en' },
  profilePicture: { type: String },
  resume: { type: String }, // URL to resume file
  points: { type: Number, default: 0 },
  badges: [{ type: String }],
  isVerified: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

// Internship Schema
const internshipSchema = new mongoose.Schema({
  title: { type: String, required: true },
  company: { type: String, required: true },
  description: { type: String, required: true },
  requiredSkills: [{ type: String }],
  location: { type: String, required: true },
  type: {
    type: String,
    enum: ['remote', 'onsite', 'hybrid'],
    default: 'remote'
  },
  duration: { type: String, default: '3 months' },
  stipend: { type: Number, required: true },
  applicationDeadline: { type: Date },
  contactEmail: { type: String, required: true },
  postedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  isActive: { type: Boolean, default: true },
  applicationsCount: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now }
});

// Application Schema
const applicationSchema = new mongoose.Schema({
  student: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  internship: { type: mongoose.Schema.Types.ObjectId, ref: 'Internship', required: true },
  status: {
    type: String,
    enum: ['applied', 'shortlisted', 'interviewed', 'selected', 'rejected'],
    default: 'applied'
  },
  appliedAt: { type: Date, default: Date.now },
  resume: { type: String }, // URL to uploaded resume
  coverLetter: { type: String },
  notes: { type: String },
  interviewDate: { type: Date },
  feedback: { type: String }
});

// Chat Message Schema
const chatMessageSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  message: { type: String, required: true },
  response: { type: String, required: true },
  language: { type: String, default: 'en' },
  isVoice: { type: Boolean, default: false },
  timestamp: { type: Date, default: Date.now }
});

// Analytics Schema
const analyticsSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  eventType: {
    type: String,
    enum: ['login', 'application', 'recommendation_view', 'chat_interaction', 'profile_update'],
    required: true
  },
  data: { type: mongoose.Schema.Types.Mixed },
  timestamp: { type: Date, default: Date.now }
});

// Badge Schema
const badgeSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
  icon: { type: String, required: true },
  criteria: { type: mongoose.Schema.Types.Mixed },
  points: { type: Number, default: 0 },
  rarity: {
    type: String,
    enum: ['common', 'rare', 'epic', 'legendary'],
    default: 'common'
  }
});

// Leaderboard Schema
const leaderboardSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  points: { type: Number, default: 0 },
  rank: { type: Number },
  badges: [{ type: String }],
  updatedAt: { type: Date, default: Date.now }
});

// Resume Schema
const resumeSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  fileName: { type: String, required: true },
  fileUrl: { type: String, required: true },
  parsedData: {
    skills: [{ type: String }],
    experience: [{ type: mongoose.Schema.Types.Mixed }],
    education: [{ type: mongoose.Schema.Types.Mixed }],
    projects: [{ type: mongoose.Schema.Types.Mixed }]
  },
  uploadedAt: { type: Date, default: Date.now }
});

// Skill Schema
const skillSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  category: { type: String },
  description: { type: String }
});

export const User = mongoose.model('User', userSchema);
export const Internship = mongoose.model('Internship', internshipSchema);
export const Application = mongoose.model('Application', applicationSchema);
export const ChatMessage = mongoose.model('ChatMessage', chatMessageSchema);
export const Analytics = mongoose.model('Analytics', analyticsSchema);
export const Badge = mongoose.model('Badge', badgeSchema);
export const Leaderboard = mongoose.model('Leaderboard', leaderboardSchema);
export const Resume = mongoose.model('Resume', resumeSchema);
export const Skill = mongoose.model('Skill', skillSchema);