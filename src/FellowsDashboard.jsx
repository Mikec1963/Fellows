import React, { useState } from 'react';
import { BookOpen, FolderKanban, Users, LayoutDashboard, User, Bell, ChevronRight, Play, Clock, CheckCircle, Circle, Plus, Calendar, Send, GraduationCap, CheckSquare, ArrowRight, Star, Home, Settings, MessageCircle, FileText, Target, UserPlus, ClipboardList, TrendingUp, AlertTriangle, ThumbsUp, ThumbsDown, Hand, X, BarChart3, Briefcase, MapPin, Filter, MoreHorizontal, ArrowUpRight, Zap, Award, PieChart, Eye } from 'lucide-react';

// ============================================
// MOCK DATA - AV FELLOWS PROGRAM
// ============================================

const currentUser = {
  id: 'f1',
  name: 'Jordan Rivera',
  location: 'San Francisco',
  email: 'jordan.rivera@stanford.edu',
  role: 'fellow',
  school: 'Stanford University',
  major: 'Economics',
  skills: ['Research', 'Market Analysis', 'Financial Modeling'],
  interests: ['Climate Tech', 'AI/ML', 'Fintech'],
  availability: 'Medium (10-15 hrs/week)',
  experienceLevel: 'Intermediate',
  activeProjects: 2,
  completedProjects: 5,
  avgRating: 4.6,
  raiseHand: false,
};

const fellows = [
  currentUser,
  { id: 'f2', name: 'Maya Chen', school: 'MIT', skills: ['Data Analysis', 'Python'], interests: ['AI/ML', 'Healthcare'], activeProjects: 1, avgRating: 4.8, availability: 'High', experienceLevel: 'Advanced', raiseHand: true },
  { id: 'f3', name: 'Alex Thompson', school: 'Harvard', skills: ['Research', 'Writing'], interests: ['Consumer', 'Retail'], activeProjects: 2, avgRating: 4.4, availability: 'Medium', experienceLevel: 'Intermediate', raiseHand: false },
  { id: 'f4', name: 'Sarah Kim', school: 'Wharton', skills: ['Financial Modeling', 'Strategy'], interests: ['Fintech', 'B2B SaaS'], activeProjects: 0, avgRating: 4.7, availability: 'High', experienceLevel: 'Advanced', raiseHand: true },
  { id: 'f5', name: 'Marcus Johnson', school: 'Chicago Booth', skills: ['Market Research', 'Sourcing'], interests: ['Healthcare', 'Biotech'], activeProjects: 3, avgRating: 4.2, availability: 'Low', experienceLevel: 'Intermediate', raiseHand: false },
  { id: 'f6', name: 'Emily Wang', school: 'Columbia', skills: ['Content Writing', 'Research'], interests: ['Climate Tech', 'Energy'], activeProjects: 1, avgRating: 4.9, availability: 'Medium', experienceLevel: 'Advanced', raiseHand: false },
  { id: 'f7', name: 'David Park', school: 'Berkeley', skills: ['Technical Analysis', 'Python'], interests: ['Deep Tech', 'Space'], activeProjects: 2, avgRating: 4.5, availability: 'Medium', experienceLevel: 'Intermediate', raiseHand: false },
  { id: 'f8', name: 'Olivia Martinez', school: 'Yale', skills: ['Research', 'Communication'], interests: ['EdTech', 'Consumer'], activeProjects: 1, avgRating: 4.3, availability: 'High', experienceLevel: 'New', raiseHand: true },
];

const captains = [
  { id: 'c1', name: 'Jen Parker', role: 'Fellows Captain', avatar: 'JP' },
  { id: 'c2', name: 'Sarah Mitchell', role: 'Fellows Captain', avatar: 'SM' },
];

const iTeamMembers = [
  { id: 'i1', name: 'Mike Palank', team: 'Leadership', role: 'CEO', projectsSubmitted: 3 },
  { id: 'i2', name: 'Drew Martinez', team: 'Climate Fund', role: 'Principal', projectsSubmitted: 8 },
  { id: 'i3', name: 'Lisa Chen', team: 'Healthcare Fund', role: 'Partner', projectsSubmitted: 5 },
  { id: 'i4', name: 'James Liu', team: 'AI Fund', role: 'Associate', projectsSubmitted: 12 },
  { id: 'i5', name: 'Rachel Wong', team: 'Seed Fund', role: 'Principal', projectsSubmitted: 6 },
];

const projectTypes = [
  'Research',
  'Sourcing', 
  'Company Analysis',
  'Market Map',
  'Content Draft',
  'Ops/Process',
  'Other'
];

const projects = [
  // Draft / Needs Scoping
  { 
    id: 'p1', 
    title: 'Space Tech Sector Overview', 
    description: 'High-level overview of commercial space technology sector.',
    type: 'Research',
    sponsor: 'James Liu',
    sponsorTeam: 'AI Fund',
    status: 'draft',
    effort: 'Medium',
    estimatedHours: 15,
    skills: ['Research', 'Technical Analysis'],
    goodForNew: false,
    createdDate: '2026-01-25',
  },
  
  // Open / Unassigned
  { 
    id: 'p2', 
    title: 'Healthcare AI Competitive Landscape', 
    description: 'Map the competitive landscape for AI-powered clinical decision support tools. Focus on Series A-B companies.',
    type: 'Market Map',
    sponsor: 'Lisa Chen',
    sponsorTeam: 'Healthcare Fund',
    status: 'open',
    effort: 'Heavy',
    estimatedHours: 20,
    startDate: '2026-01-28',
    dueDate: '2026-02-15',
    skills: ['Research', 'Market Analysis'],
    goodForNew: false,
    createdDate: '2026-01-20',
  },
  { 
    id: 'p3', 
    title: 'Climate Fund Deal Sourcing', 
    description: 'Source 20+ Series A climate tech companies in carbon capture and storage.',
    type: 'Sourcing',
    sponsor: 'Drew Martinez',
    sponsorTeam: 'Climate Fund',
    status: 'open',
    effort: 'Medium',
    estimatedHours: 12,
    startDate: '2026-01-27',
    dueDate: '2026-02-10',
    skills: ['Sourcing', 'Research'],
    goodForNew: true,
    createdDate: '2026-01-22',
  },
  
  // Assigned / In Progress
  { 
    id: 'p4', 
    title: 'NeuralCore AI Company Analysis', 
    description: 'Deep dive analysis on NeuralCore AI for Series A due diligence. Include competitive positioning, financials review, and customer references.',
    type: 'Company Analysis',
    sponsor: 'James Liu',
    sponsorTeam: 'AI Fund',
    status: 'assigned',
    effort: 'Heavy',
    estimatedHours: 25,
    hoursLogged: 18,
    startDate: '2026-01-15',
    dueDate: '2026-02-01',
    assignedTo: ['Jordan Rivera'],
    assignedIds: ['f1'],
    skills: ['Financial Modeling', 'Research'],
    goodForNew: false,
    createdDate: '2026-01-10',
  },
  { 
    id: 'p5', 
    title: 'Q4 LP Letter Content Draft', 
    description: 'Draft content sections for the Q4 2025 LP update letter. Focus on portfolio highlights and market commentary.',
    type: 'Content Draft',
    sponsor: 'Mike Palank',
    sponsorTeam: 'Leadership',
    status: 'assigned',
    effort: 'Medium',
    estimatedHours: 10,
    hoursLogged: 6,
    startDate: '2026-01-20',
    dueDate: '2026-02-05',
    assignedTo: ['Jordan Rivera'],
    assignedIds: ['f1'],
    skills: ['Writing', 'Research'],
    goodForNew: false,
    createdDate: '2026-01-18',
  },
  { 
    id: 'p6', 
    title: 'Fintech Market Map Update', 
    description: 'Update the B2B payments market map with Q4 funding data and new entrants.',
    type: 'Market Map',
    sponsor: 'Rachel Wong',
    sponsorTeam: 'Seed Fund',
    status: 'assigned',
    effort: 'Light',
    estimatedHours: 6,
    hoursLogged: 2,
    startDate: '2026-01-22',
    dueDate: '2026-02-08',
    assignedTo: ['Maya Chen'],
    assignedIds: ['f2'],
    skills: ['Research', 'Data Analysis'],
    goodForNew: true,
    createdDate: '2026-01-20',
  },
  
  // At Risk
  { 
    id: 'p7', 
    title: 'Biotech Sourcing Sprint', 
    description: 'Identify 30 early-stage biotech companies in cell therapy space.',
    type: 'Sourcing',
    sponsor: 'Lisa Chen',
    sponsorTeam: 'Healthcare Fund',
    status: 'at-risk',
    effort: 'Heavy',
    estimatedHours: 20,
    hoursLogged: 8,
    startDate: '2026-01-10',
    dueDate: '2026-01-28',
    assignedTo: ['Marcus Johnson'],
    assignedIds: ['f5'],
    skills: ['Sourcing', 'Healthcare'],
    goodForNew: false,
    riskReason: 'Behind schedule - due in 3 days',
    createdDate: '2026-01-08',
  },
  
  // Completed
  { 
    id: 'p8', 
    title: 'Climate Tech Investment Memo', 
    description: 'Investment memo for CarbonCapture Systems Series B.',
    type: 'Company Analysis',
    sponsor: 'Drew Martinez',
    sponsorTeam: 'Climate Fund',
    status: 'completed',
    effort: 'Heavy',
    estimatedHours: 15,
    hoursLogged: 14,
    completedDate: '2026-01-15',
    assignedTo: ['Jordan Rivera'],
    assignedIds: ['f1'],
    feedback: {
      quality: 5,
      timeliness: 5,
      communication: 4,
      requestAgain: true,
      comments: 'Excellent work! Very thorough analysis with great insights on competitive positioning.',
    },
    createdDate: '2025-12-20',
  },
  { 
    id: 'p9', 
    title: 'EdTech Company Briefs', 
    description: 'Write 10 company briefs for Series A EdTech companies.',
    type: 'Research',
    sponsor: 'Rachel Wong',
    sponsorTeam: 'Seed Fund',
    status: 'completed',
    effort: 'Medium',
    estimatedHours: 12,
    hoursLogged: 11,
    completedDate: '2026-01-10',
    assignedTo: ['Jordan Rivera', 'Emily Wang'],
    assignedIds: ['f1', 'f6'],
    feedback: {
      quality: 4,
      timeliness: 5,
      communication: 5,
      requestAgain: true,
      comments: 'Good research depth. Would love even more detail on go-to-market next time.',
    },
    createdDate: '2025-12-15',
  },
];

const learningResources = [
  // Module 1: VC Fundamentals
  { id: 'r1', module: 'VC Fundamentals', title: '101: Introduction to Venture Capital', type: 'Reading', duration: '20 min', completed: true, description: 'What is VC, how it works, and why it matters' },
  { id: 'r2', module: 'VC Fundamentals', title: '102: The VC Ecosystem', type: 'Reading', duration: '25 min', completed: true, description: 'LPs, GPs, and the fund lifecycle' },
  { id: 'r3', module: 'VC Fundamentals', title: 'Note on Private Equity Fundraising (HBS)', type: 'Case Study', duration: '45 min', completed: true, description: 'Harvard Business School note on PE fundraising process, actors, and dynamics' },
  
  // Module 2: The AVG Model
  { id: 'r4', module: 'The AVG Model', title: '103: Raising Capital Course Intro', type: 'Reading', duration: '15 min', completed: true, description: 'How AVG differs from traditional VC on fundraising' },
  { id: 'r5', module: 'The AVG Model', title: 'AVG vs Traditional VC Comparison', type: 'Reference', duration: '10 min', completed: true, description: 'Investor profile, check sizes, fund frequency, and total fund size differences' },
  { id: 'r6', module: 'The AVG Model', title: 'AVG Raising Capital Overview', type: 'Deep Dive', duration: '40 min', completed: false, description: 'Full overview: products, funnel, personas, and the B2C approach to venture' },
  { id: 'r7', module: 'The AVG Model', title: 'Competitive Landscape Matrix', type: 'Spreadsheet', duration: '15 min', completed: false, description: 'How AVG compares to AngelList, angel groups, traditional VC, and DIY approaches' },
  
  // Module 3: Customer Personas (JTBD)
  { id: 'r8', module: 'Customer Personas', title: 'Jobs to Be Done Framework', type: 'Reading', duration: '20 min', completed: false, description: 'Clayton Christensen\'s JTBD framework applied to LP personas' },
  { id: 'r9', module: 'Customer Personas', title: 'The 5 LP Personas', type: 'Guide', duration: '30 min', completed: false, description: 'Pay It Forward, Asset Allocator, Outsider/Learner, Networker, Deal Junkie' },
  { id: 'r10', module: 'Customer Personas', title: 'Managing the Close by Persona', type: 'Playbook', duration: '25 min', completed: false, description: 'Tailored approaches for each investor type' },
  
  // Module 4: Products & Funds
  { id: 'r11', module: 'Products & Funds', title: 'Alumni Portfolio Funds Overview', type: 'Reading', duration: '15 min', completed: false, description: 'Dartmouth, Harvard, MIT, Yale, Penn, Northwestern, Wisconsin, Stanford, Berkeley, Columbia, Duke' },
  { id: 'r12', module: 'Products & Funds', title: 'Specialty Funds Overview', type: 'Reading', duration: '15 min', completed: false, description: 'Late Stage, Early Stage, Blockchain, Social Impact funds' },
  { id: 'r13', module: 'Products & Funds', title: 'Venture Access Fund', type: 'Reading', duration: '10 min', completed: false, description: 'The true "index venture fund" - own a piece of every deal' },
  
  // Module 5: Sales & Fundraising
  { id: 'r14', module: 'Sales & Fundraising', title: 'The AVG Funnel', type: 'Guide', duration: '20 min', completed: false, description: 'Digital outreach, advertising, IR team, MP calls, and closing' },
  { id: 'r15', module: 'Sales & Fundraising', title: 'High-Tech High-Touch Approach', type: 'Playbook', duration: '15 min', completed: false, description: 'Balancing automation with personal relationships' },
];

const learningModules = [
  { 
    id: 1, 
    name: 'Week 1: VC Fundamentals', 
    description: 'Understanding the basics of venture capital, how funds work, and the key players in the ecosystem.',
    resourceCount: 3, 
    completedCount: 3, 
    status: 'completed',
    reflectionPrompts: [
      'How does the traditional VC fundraising model differ from other investment vehicles you\'re familiar with?',
      'What role do LPs play in the venture ecosystem, and why is their relationship with GPs important?',
      'Based on the HBS case, what challenges do first-time fund managers face when raising capital?'
    ],
    reflectionSubmitted: true
  },
  { 
    id: 2, 
    name: 'Week 2: The AVG Model', 
    description: 'Exploring how Alumni Ventures has differentiated itself through a B2C approach to venture capital.',
    resourceCount: 4, 
    completedCount: 2, 
    status: 'in-progress',
    reflectionPrompts: [
      'What are the key differences between AVG\'s fundraising approach and traditional VC?',
      'Why might individual accredited investors be attracted to the AVG model over other options?',
      'How does AVG\'s "high-tech high-touch" approach create competitive advantages?'
    ],
    reflectionSubmitted: false
  },
  { 
    id: 3, 
    name: 'Week 3: Customer Personas', 
    description: 'Deep dive into the Jobs to Be Done framework and understanding LP motivations.',
    resourceCount: 3, 
    completedCount: 0, 
    status: 'locked',
    reflectionPrompts: [
      'Which LP persona do you think represents the largest opportunity for AVG and why?',
      'How would you tailor your pitch differently for a "Pay It Forward" vs "Asset Allocator" persona?',
      'What emotional and social factors drive investment decisions beyond financial returns?'
    ],
    reflectionSubmitted: false
  },
  { 
    id: 4, 
    name: 'Week 4: Products & Funds', 
    description: 'Understanding AVG\'s product lineup: Alumni funds, Specialty funds, and Venture Access.',
    resourceCount: 3, 
    completedCount: 0, 
    status: 'locked',
    reflectionPrompts: [
      'What are the pros and cons of the Alumni Portfolio Fund structure from an LP perspective?',
      'How do Specialty Funds address different investor needs compared to Alumni funds?',
      'Why might the Venture Access Fund appeal to certain investor types?'
    ],
    reflectionSubmitted: false
  },
  { 
    id: 5, 
    name: 'Week 5: Sales & Fundraising', 
    description: 'The complete AVG sales funnel from lead generation to close.',
    resourceCount: 2, 
    completedCount: 0, 
    status: 'locked',
    reflectionPrompts: [
      'How does AVG\'s digital-first approach to lead generation differ from traditional VC networking?',
      'What metrics would you track to measure funnel effectiveness?',
      'How can Fellows contribute to the fundraising process during their program?'
    ],
    reflectionSubmitted: false
  },
];

const messages = [
  { id: 'm1', from: 'Jen Parker', fromRole: 'captain', to: 'all', subject: 'Welcome to Week 2!', preview: 'Great work completing Week 1. This week we dive into...', date: '2026-01-28', read: false },
  { id: 'm2', from: 'Marcus Chen', fromRole: 'fellow', to: 'Jordan Rivera', subject: 'Question about market map project', preview: 'Hey! I saw you worked on a similar project...', date: '2026-01-27', read: false },
  { id: 'm3', from: 'Sarah Mitchell', fromRole: 'captain', to: 'all', subject: 'Office Hours Reminder', preview: 'Don\'t forget our office hours tomorrow at 3pm EST...', date: '2026-01-26', read: true },
];

const upcomingEvents = [
  { id: 'e1', title: 'Fellows Office Hours', date: '2026-01-30', time: '3:00 PM EST', host: 'Jen Parker' },
  { id: 'e2', title: 'VC 101 Training Session', date: '2026-02-03', time: '11:00 AM EST', host: 'Sarah Mitchell' },
];

const programMetrics = {
  activeFellows: 8,
  activeProjects: 6,
  onTimeRate: 85,
  avgFeedbackScore: 4.5,
  utilizationRate: 87,
  projectsThisMonth: 12,
  topTeams: [
    { name: 'AI Fund', projects: 8 },
    { name: 'Climate Fund', projects: 6 },
    { name: 'Healthcare Fund', projects: 5 },
  ],
};

// ============================================
// STYLES
// ============================================

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');
  
  :root {
    --teal-900: #1a3a4a;
    --teal-800: #1e4459;
    --teal-700: #245368;
    --gold-500: #d4a84b;
    --gold-400: #e5bc5c;
    --gold-300: #f0d080;
    --slate-600: #475569;
    --slate-500: #64748b;
    --slate-400: #94a3b8;
    --slate-300: #cbd5e1;
    --slate-200: #e2e8f0;
    --slate-100: #f1f5f9;
    --slate-50: #f8fafc;
    --white: #ffffff;
    --red-500: #ef4444;
    --red-100: #fee2e2;
    --green-500: #10b981;
    --green-100: #d1fae5;
    --amber-500: #f59e0b;
    --amber-100: #fef3c7;
    --blue-500: #3b82f6;
    --blue-100: #dbeafe;
  }
  
  * { margin: 0; padding: 0; box-sizing: border-box; }
  
  body {
    font-family: 'Inter', -apple-system, sans-serif;
    background: var(--slate-100);
    color: #1e293b;
    line-height: 1.5;
  }
  
  .app-container { display: flex; min-height: 100vh; }
  
  /* Sidebar */
  .sidebar {
    width: 240px;
    background: var(--teal-900);
    color: white;
    display: flex;
    flex-direction: column;
    position: fixed;
    height: 100vh;
    z-index: 100;
  }
  
  .sidebar-header { padding: 20px; }
  
  .logo { display: flex; align-items: center; gap: 12px; }
  
  .logo-icon {
    width: 36px; height: 36px;
    background: var(--gold-500);
    border-radius: 8px;
    display: flex; align-items: center; justify-content: center;
    color: var(--teal-900);
  }
  
  .logo-text { display: flex; flex-direction: column; }
  .logo-title { font-size: 15px; font-weight: 700; color: white; line-height: 1.2; }
  .logo-subtitle { font-size: 12px; color: var(--slate-400); }
  
  .nav-section { padding: 8px 12px; flex: 1; }
  
  .nav-item {
    display: flex; align-items: center; gap: 12px;
    padding: 12px 16px; border-radius: 8px;
    cursor: pointer; transition: all 0.15s ease;
    color: var(--slate-300); font-size: 14px; font-weight: 500;
    margin-bottom: 4px;
  }
  
  .nav-item:hover { background: rgba(255,255,255,0.08); color: white; }
  .nav-item.active { background: var(--gold-500); color: var(--teal-900); }
  .nav-item svg { width: 18px; height: 18px; }
  
  .nav-badge {
    margin-left: auto;
    background: var(--gold-400); color: var(--teal-900);
    font-size: 11px; font-weight: 700;
    padding: 2px 8px; border-radius: 10px;
  }
  
  .sidebar-footer { padding: 16px; border-top: 1px solid rgba(255,255,255,0.1); }
  
  .user-card { display: flex; align-items: center; gap: 12px; }
  
  .user-avatar {
    width: 36px; height: 36px; border-radius: 50%;
    background: linear-gradient(135deg, var(--gold-400), var(--gold-500));
    display: flex; align-items: center; justify-content: center;
    font-weight: 600; font-size: 13px; color: var(--teal-900);
  }
  
  .user-info { flex: 1; }
  .user-name { font-size: 13px; font-weight: 600; color: white; }
  .user-role { font-size: 11px; color: var(--slate-400); }
  
  /* Main Content */
  .main-content { flex: 1; margin-left: 240px; min-height: 100vh; background: var(--slate-100); }
  
  .top-bar {
    background: var(--white);
    border-bottom: 1px solid var(--slate-200);
    padding: 16px 32px;
    display: flex; align-items: center; justify-content: space-between;
    position: sticky; top: 0; z-index: 50;
  }
  
  .page-title { font-size: 20px; font-weight: 700; color: #1e293b; }
  
  .top-bar-actions { display: flex; align-items: center; gap: 8px; }
  
  .icon-btn {
    width: 40px; height: 40px; border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    cursor: pointer; background: transparent; border: none;
    color: var(--slate-500); position: relative;
  }
  
  .icon-btn:hover { background: var(--slate-100); }
  
  .notification-dot {
    position: absolute; top: 8px; right: 8px;
    width: 8px; height: 8px;
    background: var(--red-500); border-radius: 50%;
  }
  
  .page-content { padding: 24px 32px; }
  
  /* Dashboard Card */
  .dashboard-card {
    background: var(--teal-900);
    border-radius: 16px;
    padding: 28px;
    margin-bottom: 24px;
    color: white;
  }
  
  .dashboard-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    margin-bottom: 20px;
  }
  
  .user-welcome h1 { font-size: 28px; font-weight: 700; margin-bottom: 4px; }
  .user-welcome .location { font-size: 14px; color: var(--slate-300); }
  
  .cohort-badge { text-align: right; }
  .cohort-badge .label { font-size: 11px; text-transform: uppercase; letter-spacing: 1px; color: var(--slate-400); }
  .cohort-badge .number { font-size: 48px; font-weight: 700; color: var(--gold-400); line-height: 1; }
  
  /* Avatar Row */
  .avatar-row {
    display: flex; gap: 16px;
    overflow-x: auto; padding-bottom: 8px; margin-bottom: 24px;
  }
  
  .avatar-item {
    display: flex; flex-direction: column; align-items: center;
    gap: 6px; cursor: pointer; min-width: 60px;
  }
  
  .avatar-circle {
    width: 48px; height: 48px; border-radius: 50%;
    background: linear-gradient(135deg, #d4a84b, #b8956b);
    display: flex; align-items: center; justify-content: center;
    font-weight: 600; font-size: 16px; color: white;
    position: relative;
  }
  
  .avatar-circle.captain { background: linear-gradient(135deg, #f97316, #ea580c); }
  .avatar-circle.selected { box-shadow: 0 0 0 3px var(--teal-900), 0 0 0 5px var(--gold-400); }
  .avatar-name { font-size: 11px; color: var(--slate-300); text-align: center; }
  
  /* To-Do Section */
  .todo-section { margin-bottom: 0; }
  .todo-header { display: flex; align-items: center; gap: 8px; margin-bottom: 12px; }
  .todo-header h3 { font-size: 14px; font-weight: 600; color: white; display: flex; align-items: center; gap: 8px; }
  .todo-count { background: var(--slate-500); color: white; font-size: 11px; font-weight: 600; padding: 2px 8px; border-radius: 10px; }
  
  .todo-cards { display: flex; gap: 12px; flex-wrap: wrap; }
  
  .todo-card {
    background: var(--gold-500);
    border-radius: 12px;
    padding: 16px 20px;
    display: flex; align-items: center; gap: 12px;
    color: var(--teal-900);
    cursor: pointer;
    min-width: 260px;
    flex: 1;
  }
  
  .todo-card:hover { background: var(--gold-400); }
  
  .todo-checkbox {
    width: 20px; height: 20px;
    border: 2px solid var(--teal-900);
    border-radius: 4px;
    display: flex; align-items: center; justify-content: center;
    flex-shrink: 0;
  }
  
  .todo-content h4 { font-size: 14px; font-weight: 600; margin-bottom: 2px; }
  .todo-content .due { font-size: 12px; opacity: 0.8; }
  
  /* Cards */
  .card {
    background: var(--white);
    border-radius: 16px;
    overflow: hidden;
    margin-bottom: 24px;
  }
  
  .card-header {
    padding: 20px 24px;
    border-bottom: 1px solid var(--slate-100);
    display: flex; align-items: center; justify-content: space-between;
  }
  
  .card-title { font-size: 16px; font-weight: 700; color: #1e293b; display: flex; align-items: center; gap: 8px; }
  .card-body { padding: 24px; }
  
  /* Buttons */
  .btn {
    display: inline-flex; align-items: center; gap: 8px;
    padding: 10px 20px; border-radius: 8px;
    font-size: 13px; font-weight: 600;
    cursor: pointer; border: none;
  }
  
  .btn-gold { background: var(--gold-500); color: var(--teal-900); }
  .btn-gold:hover { background: var(--gold-400); }
  .btn-primary { background: var(--teal-900); color: white; }
  .btn-primary:hover { background: var(--teal-800); }
  .btn-secondary { background: var(--slate-200); color: var(--slate-600); }
  .btn-success { background: var(--green-500); color: white; }
  .btn-outline { background: transparent; border: 1px solid var(--slate-300); color: var(--slate-600); }
  .btn-sm { padding: 8px 14px; font-size: 12px; }
  .btn-ghost { background: transparent; color: var(--teal-900); padding: 8px 12px; }
  .btn-ghost:hover { background: var(--slate-100); }
  
  /* Kanban Board */
  .kanban-board {
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    gap: 16px;
    overflow-x: auto;
  }
  
  .kanban-column {
    background: var(--slate-50);
    border-radius: 12px;
    min-width: 240px;
  }
  
  .kanban-header {
    padding: 16px;
    border-bottom: 1px solid var(--slate-200);
    display: flex; align-items: center; justify-content: space-between;
  }
  
  .kanban-title {
    font-size: 13px; font-weight: 600; color: var(--slate-600);
    display: flex; align-items: center; gap: 8px;
  }
  
  .kanban-count {
    background: var(--slate-200);
    color: var(--slate-600);
    font-size: 11px; font-weight: 600;
    padding: 2px 8px; border-radius: 10px;
  }
  
  .kanban-body { padding: 12px; min-height: 200px; }
  
  .kanban-card {
    background: white;
    border: 1px solid var(--slate-200);
    border-radius: 10px;
    padding: 14px;
    margin-bottom: 10px;
    cursor: pointer;
    transition: all 0.15s ease;
  }
  
  .kanban-card:hover {
    border-color: var(--gold-400);
    box-shadow: 0 2px 8px rgba(0,0,0,0.06);
  }
  
  .kanban-card.at-risk { border-left: 3px solid var(--red-500); }
  
  .kanban-card-title { font-size: 13px; font-weight: 600; color: #1e293b; margin-bottom: 6px; }
  .kanban-card-type { font-size: 11px; color: var(--slate-500); margin-bottom: 8px; }
  
  .kanban-card-meta {
    display: flex; align-items: center; gap: 8px;
    font-size: 11px; color: var(--slate-400);
  }
  
  .kanban-card-avatar {
    width: 24px; height: 24px; border-radius: 50%;
    background: var(--slate-300);
    display: flex; align-items: center; justify-content: center;
    font-size: 10px; font-weight: 600; color: white;
  }
  
  /* Project Cards */
  .project-card {
    background: var(--white);
    border: 1px solid var(--slate-200);
    border-radius: 12px;
    padding: 20px;
    margin-bottom: 16px;
  }
  
  .project-card:hover { box-shadow: 0 4px 12px rgba(0,0,0,0.06); }
  .project-card.at-risk { border-left: 4px solid var(--red-500); background: var(--red-100); }
  .project-card.open { border-left: 4px solid var(--blue-500); }
  .project-card.assigned { border-left: 4px solid var(--gold-500); }
  
  .project-header { display: flex; align-items: flex-start; justify-content: space-between; margin-bottom: 12px; }
  .project-title { font-size: 15px; font-weight: 700; color: #1e293b; margin-bottom: 4px; }
  
  .project-type {
    display: inline-block;
    padding: 4px 10px; border-radius: 6px;
    font-size: 11px; font-weight: 600;
    background: var(--slate-100); color: var(--slate-600);
  }
  
  .status-badge {
    display: inline-flex; align-items: center; gap: 6px;
    padding: 6px 12px; border-radius: 20px;
    font-size: 11px; font-weight: 600;
  }
  
  .status-badge.draft { background: var(--slate-100); color: var(--slate-500); }
  .status-badge.open { background: var(--blue-100); color: var(--blue-500); }
  .status-badge.assigned { background: var(--amber-100); color: var(--amber-500); }
  .status-badge.at-risk { background: var(--red-100); color: var(--red-500); }
  .status-badge.completed { background: var(--green-100); color: var(--green-500); }
  
  .project-description { font-size: 14px; color: var(--slate-600); margin-bottom: 16px; line-height: 1.5; }
  
  .project-meta {
    display: flex; flex-wrap: wrap; gap: 16px;
    font-size: 12px; color: var(--slate-500);
    margin-bottom: 16px;
  }
  
  .project-meta-item { display: flex; align-items: center; gap: 6px; }
  
  .project-tags { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 16px; }
  
  .tag {
    font-size: 11px; padding: 4px 10px;
    border-radius: 6px;
    background: var(--slate-100); color: var(--slate-600);
    font-weight: 500;
  }
  
  .tag.new-friendly { background: var(--green-100); color: var(--green-500); }
  .tag.experienced { background: var(--amber-100); color: var(--amber-500); }
  
  .project-footer {
    display: flex; align-items: center; justify-content: space-between;
    padding-top: 16px; border-top: 1px solid var(--slate-100);
  }
  
  .submitter { display: flex; align-items: center; gap: 10px; }
  
  .submitter-avatar {
    width: 32px; height: 32px; border-radius: 50%;
    background: var(--teal-900);
    display: flex; align-items: center; justify-content: center;
    font-size: 11px; font-weight: 600; color: white;
  }
  
  .submitter-name { font-size: 13px; font-weight: 600; color: #1e293b; }
  .submitter-team { font-size: 11px; color: var(--slate-500); }
  
  /* Feedback Card */
  .feedback-card {
    background: var(--green-100);
    border: 1px solid #a7f3d0;
    border-radius: 12px;
    padding: 16px;
    margin-top: 16px;
  }
  
  .feedback-scores { display: flex; gap: 24px; margin-bottom: 12px; }
  
  .feedback-score { text-align: center; }
  .feedback-score-value { font-size: 20px; font-weight: 700; color: var(--green-500); }
  .feedback-score-label { font-size: 11px; color: var(--slate-500); }
  
  .feedback-comment { font-size: 13px; color: var(--slate-600); font-style: italic; }
  
  /* Stats Grid */
  .stats-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 16px;
    margin-bottom: 24px;
  }
  
  .stat-card {
    background: var(--white);
    border: 1px solid var(--slate-200);
    border-radius: 12px;
    padding: 20px;
  }
  
  .stat-value { font-size: 32px; font-weight: 700; color: #1e293b; margin-bottom: 4px; }
  .stat-label { font-size: 12px; color: var(--slate-500); }
  .stat-trend { font-size: 12px; color: var(--green-500); margin-top: 4px; }
  
  /* Workload Chart */
  .workload-chart { display: flex; flex-direction: column; gap: 12px; }
  
  .workload-row {
    display: flex; align-items: center; gap: 12px;
    padding: 12px;
    background: var(--slate-50);
    border-radius: 8px;
  }
  
  .workload-name { width: 120px; font-size: 13px; font-weight: 600; }
  
  .workload-bar-container { flex: 1; height: 8px; background: var(--slate-200); border-radius: 4px; }
  
  .workload-bar {
    height: 100%; border-radius: 4px;
    transition: width 0.3s ease;
  }
  
  .workload-bar.low { background: var(--green-500); }
  .workload-bar.medium { background: var(--gold-500); }
  .workload-bar.high { background: var(--red-500); }
  
  .workload-label { width: 80px; text-align: right; font-size: 12px; color: var(--slate-500); }
  
  /* Raise Hand Toggle */
  .raise-hand-toggle {
    display: flex; align-items: center; gap: 12px;
    padding: 16px;
    background: var(--amber-100);
    border: 1px solid #fcd34d;
    border-radius: 12px;
    margin-bottom: 24px;
  }
  
  .raise-hand-toggle.active {
    background: var(--green-100);
    border-color: #a7f3d0;
  }
  
  .toggle-switch {
    width: 48px; height: 24px;
    background: var(--slate-300);
    border-radius: 12px;
    position: relative;
    cursor: pointer;
  }
  
  .toggle-switch.active { background: var(--green-500); }
  
  .toggle-knob {
    width: 20px; height: 20px;
    background: white;
    border-radius: 50%;
    position: absolute;
    top: 2px; left: 2px;
    transition: left 0.2s ease;
    box-shadow: 0 1px 3px rgba(0,0,0,0.2);
  }
  
  .toggle-switch.active .toggle-knob { left: 26px; }
  
  /* Learning Resources */
  .resource-item {
    display: flex; align-items: center; gap: 12px;
    padding: 14px;
    border: 1px solid var(--slate-200);
    border-radius: 10px;
    margin-bottom: 10px;
  }
  
  .resource-item.completed { background: var(--green-100); border-color: #a7f3d0; }
  
  .resource-check {
    width: 24px; height: 24px; border-radius: 6px;
    display: flex; align-items: center; justify-content: center;
  }
  
  .resource-check.completed { background: var(--green-500); color: white; }
  .resource-check.pending { background: var(--slate-200); color: var(--slate-400); }
  
  .resource-info { flex: 1; }
  .resource-title { font-size: 14px; font-weight: 500; color: #1e293b; }
  .resource-meta { font-size: 12px; color: var(--slate-500); }
  
  /* Tabs */
  .tabs {
    display: flex; gap: 4px;
    background: var(--slate-100);
    padding: 4px; border-radius: 10px;
    margin-bottom: 24px; width: fit-content;
  }
  
  .tab {
    padding: 10px 20px; border-radius: 8px;
    font-size: 13px; font-weight: 500;
    color: var(--slate-500);
    cursor: pointer; background: transparent; border: none;
  }
  
  .tab:hover { color: #1e293b; }
  .tab.active { background: var(--white); color: #1e293b; box-shadow: 0 1px 3px rgba(0,0,0,0.08); }
  
  /* Modal */
  .modal-overlay {
    position: fixed; top: 0; left: 0; right: 0; bottom: 0;
    background: rgba(0,0,0,0.5);
    display: flex; align-items: center; justify-content: center;
    z-index: 1000;
  }
  
  .modal {
    background: white;
    border-radius: 16px;
    width: 100%; max-width: 600px;
    max-height: 90vh; overflow: hidden;
  }
  
  .modal-header {
    padding: 24px;
    border-bottom: 1px solid var(--slate-200);
    display: flex; align-items: center; justify-content: space-between;
  }
  
  .modal-title { font-size: 18px; font-weight: 700; color: #1e293b; }
  
  .modal-close {
    width: 32px; height: 32px; border-radius: 8px;
    display: flex; align-items: center; justify-content: center;
    cursor: pointer; background: transparent; border: none;
    color: var(--slate-400);
  }
  
  .modal-close:hover { background: var(--slate-100); }
  
  .modal-body { padding: 24px; overflow-y: auto; max-height: calc(90vh - 140px); }
  .modal-footer { padding: 16px 24px; border-top: 1px solid var(--slate-200); display: flex; justify-content: flex-end; gap: 12px; }
  
  /* Form Elements */
  .form-group { margin-bottom: 20px; }
  .form-label { display: block; font-size: 13px; font-weight: 600; color: #1e293b; margin-bottom: 8px; }
  
  .form-input {
    width: 100%; padding: 12px 16px;
    border: 1px solid var(--slate-200);
    border-radius: 10px;
    font-size: 14px; color: #1e293b;
  }
  
  .form-input:focus { outline: none; border-color: var(--gold-500); box-shadow: 0 0 0 3px rgba(212, 168, 75, 0.2); }
  
  .form-textarea { min-height: 100px; resize: vertical; font-family: inherit; }
  
  .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
  
  /* Rating Input */
  .rating-input { display: flex; gap: 4px; }
  
  .rating-btn {
    width: 40px; height: 40px;
    border: 1px solid var(--slate-200);
    border-radius: 8px;
    display: flex; align-items: center; justify-content: center;
    font-size: 14px; font-weight: 600;
    cursor: pointer; background: white;
  }
  
  .rating-btn:hover { border-color: var(--gold-500); }
  .rating-btn.selected { background: var(--gold-500); border-color: var(--gold-500); color: var(--teal-900); }
  
  /* Role Switcher */
  .role-switcher {
    display: flex; gap: 2px;
    padding: 3px;
    background: rgba(255,255,255,0.08);
    border-radius: 8px;
    margin-bottom: 16px;
  }
  
  .role-option {
    flex: 1; padding: 8px 8px;
    border-radius: 6px;
    font-size: 11px; font-weight: 600;
    cursor: pointer;
    background: transparent;
    color: var(--slate-400);
    border: none; text-align: center;
  }
  
  .role-option.active { background: var(--gold-500); color: var(--teal-900); }
  
  /* Fellow Grid */
  .fellow-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
    gap: 16px;
  }
  
  .fellow-card {
    background: var(--white);
    border: 1px solid var(--slate-200);
    border-radius: 12px;
    padding: 20px;
  }
  
  .fellow-card:hover { border-color: var(--gold-400); box-shadow: 0 4px 12px rgba(0,0,0,0.06); }
  
  .fellow-header { display: flex; align-items: center; gap: 12px; margin-bottom: 12px; }
  
  .fellow-avatar {
    width: 48px; height: 48px; border-radius: 50%;
    background: linear-gradient(135deg, var(--gold-400), var(--gold-500));
    display: flex; align-items: center; justify-content: center;
    font-weight: 700; font-size: 16px; color: var(--teal-900);
  }
  
  .fellow-name { font-size: 15px; font-weight: 600; color: #1e293b; }
  .fellow-school { font-size: 12px; color: var(--slate-500); }
  
  .fellow-stats { display: flex; gap: 16px; margin-bottom: 12px; }
  .fellow-stat { text-align: center; }
  .fellow-stat-value { font-size: 18px; font-weight: 700; color: #1e293b; }
  .fellow-stat-label { font-size: 11px; color: var(--slate-500); }
  
  .fellow-skills { display: flex; flex-wrap: wrap; gap: 4px; }
  
  /* Two Column Grid */
  .two-col-grid { display: grid; grid-template-columns: 2fr 1fr; gap: 24px; }
  .three-col-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
`;

// ============================================
// MAIN APP COMPONENT
// ============================================

const FellowsDashboard = () => {
  const [userRole, setUserRole] = useState('fellow'); // 'fellow' | 'av' | 'captain'
  const [activeView, setActiveView] = useState('dashboard');
  const [showModal, setShowModal] = useState(null);
  const [projectTab, setProjectTab] = useState('my-work');
  const [raiseHand, setRaiseHand] = useState(false);
  const [pipelineView, setPipelineView] = useState('kanban');
  const [selectedFellow, setSelectedFellow] = useState(null);
  const [expressedInterest, setExpressedInterest] = useState([]);
  const [showPasswordModal, setShowPasswordModal] = useState(null);
  const [passwordInput, setPasswordInput] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return localStorage.getItem('av_fellows_auth') === 'true';
  });
  
  const APP_PASSWORD = 'Nextgen2026!';
  
  const fellowNav = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'my-projects', label: 'My Projects', icon: FolderKanban, badge: 2 },
    { id: 'available', label: 'Available Work', icon: Target, badge: projects.filter(p => p.status === 'open').length },
    { id: 'learning', label: 'Learning', icon: BookOpen },
    { id: 'fellows', label: 'Fellows Directory', icon: Users },
    { id: 'profile', label: 'My Profile', icon: Settings },
    { id: 'messages', label: 'Messages', icon: MessageCircle, badge: 2 },
  ];
  
  const avNav = [
    { id: 'av-dashboard', label: 'Dashboard', icon: Home },
    { id: 'submit-project', label: 'Submit Project', icon: Plus },
    { id: 'my-projects', label: 'My Projects', icon: FolderKanban },
    { id: 'pipeline', label: 'Project Pipeline', icon: ClipboardList },
    { id: 'fellows', label: 'Browse Fellows', icon: Users },
  ];
  
  const captainNav = [
    { id: 'captain-dashboard', label: 'Program Overview', icon: BarChart3 },
    { id: 'pipeline', label: 'All Projects', icon: FolderKanban },
    { id: 'unassigned', label: 'Unassigned', icon: AlertTriangle, badge: projects.filter(p => p.status === 'open').length },
    { id: 'fellows-manage', label: 'Manage Fellows', icon: Users },
    { id: 'workload', label: 'Workload', icon: PieChart },
    { id: 'learning-admin', label: 'Learning Progress', icon: BookOpen },
    { id: 'events', label: 'Events', icon: Calendar },
    { id: 'admin', label: 'Admin', icon: Settings },
  ];
  
  const navItems = userRole === 'fellow' ? fellowNav : userRole === 'av' ? avNav : captainNav;
  
  const getInitials = (name) => name.split(' ').map(n => n[0]).join('');
  
  const handleRoleSwitch = (role) => {
    if (role === 'fellow') {
      setUserRole('fellow');
      setActiveView('dashboard');
    } else if (isAuthenticated) {
      setUserRole(role);
      setActiveView(role === 'av' ? 'av-dashboard' : 'captain-dashboard');
    } else {
      setShowPasswordModal(role);
      setPasswordInput('');
      setPasswordError('');
    }
  };
  
  const verifyPassword = () => {
    if (passwordInput === APP_PASSWORD) {
      setIsAuthenticated(true);
      localStorage.setItem('av_fellows_auth', 'true');
      setUserRole(showPasswordModal);
      setActiveView(showPasswordModal === 'av' ? 'av-dashboard' : 'captain-dashboard');
      setShowPasswordModal(null);
      setPasswordInput('');
      setPasswordError('');
    } else {
      setPasswordError('Incorrect password');
    }
  };
  
  const logout = () => {
    localStorage.removeItem('av_fellows_auth');
    setIsAuthenticated(false);
    setUserRole('fellow');
    setActiveView('dashboard');
  };
  
  const toggleExpressInterest = (projectId) => {
    setExpressedInterest(prev => 
      prev.includes(projectId) 
        ? prev.filter(id => id !== projectId)
        : [...prev, projectId]
    );
  };
  
  const viewFellowProfile = (fellow) => {
    setSelectedFellow(fellow);
    setActiveView('fellow-profile');
  };
  
  // ============================================
  // FELLOW VIEWS
  // ============================================
  
  const FellowDashboard = () => {
    const myProjects = projects.filter(p => p.assignedIds?.includes('f1') && p.status !== 'completed');
    const recentCompleted = projects.filter(p => p.assignedIds?.includes('f1') && p.status === 'completed').slice(0, 2);
    
    return (
      <>
        {/* Main Dashboard Card */}
        <div className="dashboard-card">
          <div className="dashboard-header">
            <div className="user-welcome">
              <h1>{currentUser.name}</h1>
              <div className="location">{currentUser.school} · {currentUser.location}</div>
            </div>
            <div className="cohort-badge">
              <div className="label">FELLOWS</div>
              <div className="number">2026</div>
            </div>
          </div>
          
          {/* Avatar Row - Captains + Fellows */}
          <div className="avatar-row">
            {captains.map(captain => (
              <div key={captain.id} className="avatar-item">
                <div className="avatar-circle captain">{captain.avatar}</div>
                <div className="avatar-name">{captain.name.split(' ')[0]}</div>
              </div>
            ))}
            {fellows.slice(0, 10).map(fellow => (
              <div key={fellow.id} className="avatar-item">
                <div className={`avatar-circle ${fellow.id === 'f1' ? 'selected' : ''}`}>
                  {getInitials(fellow.name)}
                </div>
                <div className="avatar-name">{fellow.name.split(' ')[0]}</div>
              </div>
            ))}
          </div>
          
          {/* Two Column: My Active Projects + My Learning Opportunities */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, marginTop: 24 }}>
            {/* My Active Projects */}
            <div className="todo-section">
              <div className="todo-header">
                <h3>
                  <CheckSquare size={16} />
                  My Active Projects
                  <span className="todo-count">{myProjects.length}</span>
                </h3>
              </div>
              <div className="todo-cards">
                {myProjects.map(project => (
                  <div key={project.id} className="todo-card" onClick={() => setShowModal('project-detail')}>
                    <div className="todo-checkbox" />
                    <div className="todo-content">
                      <h4>{project.title}</h4>
                      <div className="due">Due {project.dueDate} · {project.hoursLogged}/{project.estimatedHours} hrs</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            {/* My Learning Opportunities */}
            <div className="todo-section" style={{ background: 'linear-gradient(135deg, #4c1d95 0%, #5b21b6 100%)' }}>
              <div className="todo-header">
                <h3>
                  <BookOpen size={16} />
                  My Learning Opportunities
                  <span className="todo-count">{learningResources.filter(r => !r.completed).length}</span>
                </h3>
              </div>
              <div className="todo-cards">
                {learningResources.filter(r => !r.completed).slice(0, 3).map(resource => (
                  <div key={resource.id} className="todo-card" onClick={() => setActiveView('learning')}>
                    <div className="todo-checkbox" style={{ borderColor: '#a78bfa' }}>
                      <Circle size={12} style={{ color: '#a78bfa' }} />
                    </div>
                    <div className="todo-content">
                      <h4>{resource.title}</h4>
                      <div className="due">{resource.module} · {resource.duration}</div>
                    </div>
                  </div>
                ))}
                <button 
                  className="btn btn-sm" 
                  style={{ width: '100%', background: 'rgba(167, 139, 250, 0.2)', color: '#c4b5fd', border: '1px solid #a78bfa', marginTop: 8 }}
                  onClick={() => setActiveView('learning')}
                >
                  View Full Curriculum
                </button>
              </div>
            </div>
          </div>
        </div>
        
        {/* Raise Hand Toggle */}
        <div className={`raise-hand-toggle ${raiseHand ? 'active' : ''}`}>
          <Hand size={20} />
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 600, fontSize: 14 }}>Raise Hand for More Work</div>
            <div style={{ fontSize: 12, color: 'var(--slate-500)' }}>
              {raiseHand ? 'Captains can see you\'re available for new projects' : 'Let captains know you have capacity for more projects'}
            </div>
          </div>
          <div className={`toggle-switch ${raiseHand ? 'active' : ''}`} onClick={() => setRaiseHand(!raiseHand)}>
            <div className="toggle-knob" />
          </div>
        </div>
        
        <div className="two-col-grid">
          <div>
            {/* Available Projects */}
            <div className="card">
              <div className="card-header">
                <div className="card-title"><Target size={18} /> Available Projects</div>
                <button className="btn btn-sm btn-ghost" onClick={() => setActiveView('available')}>View All</button>
              </div>
              <div className="card-body">
                {projects.filter(p => p.status === 'open').slice(0, 2).map(project => (
                  <div key={project.id} className="project-card open">
                    <div className="project-header">
                      <div>
                        <div className="project-title">{project.title}</div>
                        <span className="project-type">{project.type}</span>
                      </div>
                      <span className="status-badge open">Open</span>
                    </div>
                    <div className="project-meta">
                      <div className="project-meta-item"><Clock size={14} /> {project.estimatedHours} hrs</div>
                      <div className="project-meta-item"><Calendar size={14} /> Due {project.dueDate}</div>
                    </div>
                    <div className="project-tags">
                      {project.goodForNew && <span className="tag new-friendly">Good for New Fellows</span>}
                      {project.skills?.slice(0, 2).map(s => <span key={s} className="tag">{s}</span>)}
                    </div>
                    <div className="project-footer">
                      <div className="submitter">
                        <div className="submitter-avatar">{getInitials(project.sponsor)}</div>
                        <div>
                          <div className="submitter-name">{project.sponsor}</div>
                          <div className="submitter-team">{project.sponsorTeam}</div>
                        </div>
                      </div>
                      <div style={{ display: 'flex', gap: 8 }}>
                        <button className="btn btn-sm btn-secondary"><Eye size={14} /> View Request</button>
                        <button className="btn btn-sm btn-success"><Hand size={14} /> Express Interest</button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Recent Feedback */}
            <div className="card">
              <div className="card-header">
                <div className="card-title"><Star size={18} /> Recent Feedback</div>
              </div>
              <div className="card-body">
                {recentCompleted.map(project => (
                  <div key={project.id} style={{ marginBottom: 16 }}>
                    <div style={{ fontWeight: 600, marginBottom: 8 }}>{project.title}</div>
                    <div className="feedback-card">
                      <div className="feedback-scores">
                        <div className="feedback-score">
                          <div className="feedback-score-value">{project.feedback.quality}/5</div>
                          <div className="feedback-score-label">Quality</div>
                        </div>
                        <div className="feedback-score">
                          <div className="feedback-score-value">{project.feedback.timeliness}/5</div>
                          <div className="feedback-score-label">Timeliness</div>
                        </div>
                        <div className="feedback-score">
                          <div className="feedback-score-value">{project.feedback.communication}/5</div>
                          <div className="feedback-score-label">Communication</div>
                        </div>
                      </div>
                      <div className="feedback-comment">"{project.feedback.comments}"</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          <div>
            {/* Learning Progress Summary */}
            <div className="card">
              <div className="card-header">
                <div className="card-title"><BookOpen size={18} /> Learning Progress</div>
                <button className="btn btn-sm btn-ghost" onClick={() => setActiveView('learning')}>View All</button>
              </div>
              <div className="card-body">
                <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 16 }}>
                  <div style={{ 
                    width: 64, height: 64, borderRadius: '50%', 
                    background: `conic-gradient(var(--green-500) 0deg, var(--green-500) 120deg, var(--slate-200) 120deg)`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center'
                  }}>
                    <div style={{ width: 48, height: 48, borderRadius: '50%', background: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700 }}>
                      33%
                    </div>
                  </div>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 18 }}>5 of 15</div>
                    <div style={{ fontSize: 13, color: 'var(--slate-500)' }}>resources completed</div>
                  </div>
                </div>
                <div style={{ padding: 12, background: 'var(--amber-100)', border: '1px solid #fcd34d', borderRadius: 8 }}>
                  <div style={{ fontSize: 11, color: 'var(--amber-500)', fontWeight: 600, marginBottom: 4 }}>UP NEXT</div>
                  <div style={{ fontWeight: 600 }}>AVG Raising Capital Overview</div>
                  <div style={{ fontSize: 12, color: 'var(--slate-500)' }}>The AVG Model · 40 min</div>
                </div>
              </div>
            </div>
            
            {/* Upcoming Activities */}
            <div className="card">
              <div className="card-header">
                <div className="card-title"><Calendar size={18} /> Upcoming Activities</div>
              </div>
              <div className="card-body">
                {upcomingEvents.map(event => (
                  <div key={event.id} style={{ padding: 12, background: 'var(--slate-50)', borderRadius: 8, marginBottom: 8 }}>
                    <div style={{ fontWeight: 600, fontSize: 14 }}>{event.title}</div>
                    <div style={{ fontSize: 12, color: 'var(--slate-500)' }}>{event.date} · {event.time}</div>
                    <div style={{ fontSize: 12, color: 'var(--slate-500)' }}>Host: {event.host}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </>
    );
  };
  
  const LearningView = () => {
    const [expandedModule, setExpandedModule] = useState(2);
    
    return (
      <>
        <div style={{ marginBottom: 24 }}>
          <p style={{ color: 'var(--slate-500)' }}>Complete the curriculum to build your VC knowledge and skills.</p>
        </div>
        
        <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)', marginBottom: 24 }}>
          <div className="stat-card">
            <div className="stat-value">5/15</div>
            <div className="stat-label">Resources Completed</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">1/5</div>
            <div className="stat-label">Modules Complete</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">~3 hrs</div>
            <div className="stat-label">Remaining</div>
          </div>
        </div>
        
        {learningModules.map(module => {
          const moduleResources = learningResources.filter(r => r.module === module.name);
          const isExpanded = expandedModule === module.id;
          
          return (
            <div key={module.id} style={{ marginBottom: 16 }}>
              <div 
                onClick={() => setExpandedModule(isExpanded ? null : module.id)}
                style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                  padding: '16px 20px',
                  background: module.status === 'completed' ? 'var(--green-100)' : module.status === 'in-progress' ? 'var(--amber-100)' : 'var(--slate-50)',
                  border: `1px solid ${module.status === 'completed' ? '#a7f3d0' : module.status === 'in-progress' ? '#fcd34d' : 'var(--slate-200)'}`,
                  borderRadius: 12,
                  cursor: 'pointer',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{
                    width: 32, height: 32, borderRadius: 8,
                    background: module.status === 'completed' ? 'var(--green-500)' : module.status === 'in-progress' ? 'var(--gold-500)' : 'var(--slate-300)',
                    color: module.status === 'locked' ? 'var(--slate-500)' : 'white',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontWeight: 700, fontSize: 14
                  }}>
                    {module.status === 'completed' ? <CheckCircle size={16} /> : module.id}
                  </div>
                  <div>
                    <div style={{ fontWeight: 600 }}>{module.name}</div>
                    <div style={{ fontSize: 13, color: 'var(--slate-500)' }}>
                      {module.completedCount} / {module.resourceCount} resources
                      {module.status === 'locked' && ' · Locked'}
                    </div>
                  </div>
                </div>
                <ChevronRight size={20} style={{ 
                  color: 'var(--slate-400)',
                  transform: isExpanded ? 'rotate(90deg)' : 'none',
                  transition: 'transform 0.2s'
                }} />
              </div>
              
              {isExpanded && (
                <div style={{ marginTop: 8, paddingLeft: 44 }}>
                  {moduleResources.map(resource => (
                    <div 
                      key={resource.id} 
                      className={`resource-item ${resource.completed ? 'completed' : ''}`}
                      style={{ marginBottom: 8 }}
                    >
                      <div className={`resource-check ${resource.completed ? 'completed' : 'pending'}`}>
                        {resource.completed ? <CheckCircle size={14} /> : <Circle size={14} />}
                      </div>
                      <div className="resource-info" style={{ flex: 1 }}>
                        <div className="resource-title">{resource.title}</div>
                        <div className="resource-meta">{resource.type} · {resource.duration}</div>
                        {resource.description && (
                          <div style={{ fontSize: 12, color: 'var(--slate-500)', marginTop: 4 }}>{resource.description}</div>
                        )}
                      </div>
                      {!resource.completed && module.status !== 'locked' && (
                        <button className="btn btn-sm btn-gold">Start</button>
                      )}
                      {resource.completed && (
                        <button className="btn btn-sm btn-secondary">Review</button>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </>
    );
  };
  
  const AvailableWork = () => {
    const openProjects = projects.filter(p => p.status === 'open');
    
    return (
      <>
        <div style={{ marginBottom: 24 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <h2 style={{ fontSize: 24, fontWeight: 700, color: 'var(--teal-900)', margin: 0 }}>Available Projects</h2>
              <p style={{ color: 'var(--slate-500)', marginTop: 4 }}>{openProjects.length} projects looking for Fellows</p>
            </div>
            {expressedInterest.length > 0 && (
              <div style={{ background: 'var(--green-100)', color: 'var(--green-700)', padding: '8px 16px', borderRadius: 8, fontWeight: 600 }}>
                You've expressed interest in {expressedInterest.length} project{expressedInterest.length > 1 ? 's' : ''}
              </div>
            )}
          </div>
        </div>
        
        {openProjects.length === 0 ? (
          <div style={{ textAlign: 'center', padding: 48, color: 'var(--slate-500)' }}>
            <Target size={48} style={{ marginBottom: 16, opacity: 0.5 }} />
            <h3>No projects available right now</h3>
            <p>Check back soon or raise your hand to let Captains know you're ready for work!</p>
          </div>
        ) : (
          openProjects.map(project => {
            const hasInterest = expressedInterest.includes(project.id);
            return (
              <div key={project.id} className="project-card open" style={{ borderLeftColor: hasInterest ? 'var(--green-500)' : undefined }}>
                <div className="project-header">
                  <div>
                    <div className="project-title">{project.title}</div>
                    <span className="project-type">{project.type}</span>
                  </div>
                  <span className="status-badge open">Open</span>
                </div>
                <div className="project-description">{project.description}</div>
                <div className="project-meta">
                  <div className="project-meta-item"><Calendar size={14} /> Start: {project.assignmentDate || 'ASAP'}</div>
                  <div className="project-meta-item"><Calendar size={14} /> Due: {project.dueDate}</div>
                  <div className="project-meta-item"><Clock size={14} /> ~{project.estimatedHours} hrs ({project.effort})</div>
                </div>
                <div className="project-tags">
                  {project.goodForNew && <span className="tag new-friendly">Good for New Fellows</span>}
                  {!project.goodForNew && <span className="tag experienced">Experienced Fellow</span>}
                  {project.skills?.map(s => <span key={s} className="tag">{s}</span>)}
                </div>
                <div className="project-footer">
                  <div className="submitter">
                    <div className="submitter-avatar">{getInitials(project.sponsor)}</div>
                    <div>
                      <div className="submitter-name">{project.sponsor}</div>
                      <div className="submitter-team">{project.sponsorTeam}</div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <button className="btn btn-sm btn-secondary" onClick={() => setShowModal('project-detail')}>
                      <Eye size={14} /> View Details
                    </button>
                    <button 
                      className="btn btn-sm"
                      onClick={() => toggleExpressInterest(project.id)}
                      style={{
                        background: hasInterest ? 'var(--green-600)' : 'var(--green-100)',
                        color: hasInterest ? 'white' : 'var(--green-700)',
                        border: `1px solid ${hasInterest ? 'var(--green-600)' : 'var(--green-300)'}`,
                      }}
                    >
                      <Hand size={14} /> {hasInterest ? 'Interest Expressed ✓' : 'Express Interest'}
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </>
    );
  };
  
  // ============================================
  // PROFILE VIEW
  // ============================================
  
  const ProfileView = () => {
    const [isEditing, setIsEditing] = useState(false);
    const [profile, setProfile] = useState({
      ...currentUser,
      bio: 'MBA candidate passionate about early-stage investing and climate tech. Previously worked in management consulting.',
      linkedIn: 'linkedin.com/in/jordanrivera',
      interests: ['Climate Tech', 'AI/ML', 'Healthcare'],
      expertise: ['Market Research', 'Financial Modeling', 'Competitive Analysis'],
      contactEmail: currentUser.email,
      phone: '',
      schoolAffiliations: ['Stanford University', 'Columbia University'],
    });
    
    const interestOptions = ['Climate Tech', 'AI/ML', 'Healthcare', 'Fintech', 'Consumer', 'Enterprise', 'Crypto/Web3', 'EdTech', 'Real Estate', 'Food & Ag'];
    const expertiseOptions = ['Market Research', 'Financial Modeling', 'Competitive Analysis', 'Data Analysis', 'Python', 'Excel', 'Writing', 'Design', 'Sales', 'Operations'];
    
    return (
      <>
        {/* Profile Header */}
        <div className="card" style={{ marginBottom: 24 }}>
          <div className="card-body" style={{ display: 'flex', gap: 24, alignItems: 'flex-start' }}>
            <div style={{ position: 'relative' }}>
              <div style={{
                width: 120, height: 120, borderRadius: '50%',
                background: 'linear-gradient(135deg, #d4a84b, #f0d080)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 36, fontWeight: 700, color: 'white'
              }}>
                {getInitials(profile.name)}
              </div>
              {isEditing && (
                <button style={{
                  position: 'absolute', bottom: 0, right: 0,
                  width: 36, height: 36, borderRadius: '50%',
                  background: 'var(--teal-700)', border: 'none', color: 'white',
                  cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center'
                }}>
                  <Plus size={18} />
                </button>
              )}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <h2 style={{ fontSize: 24, fontWeight: 700, margin: 0 }}>{profile.name}</h2>
                  <p style={{ color: 'var(--slate-500)', margin: '4px 0' }}>{profile.school} • {profile.location}</p>
                  <div className="cohort-badge" style={{ display: 'inline-block', marginTop: 8 }}>
                    <span style={{ background: 'var(--gold-500)', color: 'white', padding: '4px 12px', borderRadius: 4, fontSize: 12, fontWeight: 600 }}>
                      FELLOWS 2026
                    </span>
                  </div>
                </div>
                <button className="btn btn-secondary" onClick={() => setIsEditing(!isEditing)}>
                  <Settings size={16} /> {isEditing ? 'Cancel' : 'Edit Profile'}
                </button>
              </div>
            </div>
          </div>
        </div>
        
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
          {/* About Section */}
          <div className="card">
            <div className="card-header">
              <div className="card-title">About</div>
            </div>
            <div className="card-body">
              {isEditing ? (
                <textarea 
                  className="form-input form-textarea"
                  value={profile.bio}
                  onChange={(e) => setProfile({...profile, bio: e.target.value})}
                  placeholder="Tell us about yourself, your background, and what you're hoping to learn..."
                  style={{ minHeight: 120 }}
                />
              ) : (
                <p style={{ color: 'var(--slate-600)', lineHeight: 1.6 }}>{profile.bio}</p>
              )}
            </div>
          </div>
          
          {/* Contact Information */}
          <div className="card">
            <div className="card-header">
              <div className="card-title">Contact Information</div>
            </div>
            <div className="card-body">
              <div className="form-group">
                <label className="form-label">Email</label>
                <input className="form-input" value={profile.contactEmail} disabled={!isEditing} 
                  onChange={(e) => setProfile({...profile, contactEmail: e.target.value})} />
              </div>
              <div className="form-group">
                <label className="form-label">LinkedIn</label>
                <input className="form-input" value={profile.linkedIn} disabled={!isEditing}
                  placeholder="linkedin.com/in/yourprofile"
                  onChange={(e) => setProfile({...profile, linkedIn: e.target.value})} />
              </div>
              <div className="form-group">
                <label className="form-label">Phone (optional)</label>
                <input className="form-input" value={profile.phone} disabled={!isEditing}
                  placeholder="+1 (555) 123-4567"
                  onChange={(e) => setProfile({...profile, phone: e.target.value})} />
              </div>
            </div>
          </div>
          
          {/* Interests */}
          <div className="card">
            <div className="card-header">
              <div className="card-title">Areas of Interest</div>
            </div>
            <div className="card-body">
              {isEditing ? (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {interestOptions.map(interest => (
                    <button
                      key={interest}
                      onClick={() => {
                        const newInterests = profile.interests.includes(interest)
                          ? profile.interests.filter(i => i !== interest)
                          : [...profile.interests, interest];
                        setProfile({...profile, interests: newInterests});
                      }}
                      style={{
                        padding: '6px 12px', borderRadius: 20, fontSize: 13, cursor: 'pointer',
                        background: profile.interests.includes(interest) ? 'var(--gold-500)' : 'var(--slate-100)',
                        color: profile.interests.includes(interest) ? 'white' : 'var(--slate-600)',
                        border: 'none'
                      }}
                    >
                      {interest}
                    </button>
                  ))}
                </div>
              ) : (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {profile.interests.map(interest => (
                    <span key={interest} className="tag" style={{ background: 'var(--gold-100)', color: 'var(--gold-700)' }}>
                      {interest}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
          
          {/* Expertise */}
          <div className="card">
            <div className="card-header">
              <div className="card-title">Skills & Expertise</div>
            </div>
            <div className="card-body">
              {isEditing ? (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {expertiseOptions.map(skill => (
                    <button
                      key={skill}
                      onClick={() => {
                        const newExpertise = profile.expertise.includes(skill)
                          ? profile.expertise.filter(s => s !== skill)
                          : [...profile.expertise, skill];
                        setProfile({...profile, expertise: newExpertise});
                      }}
                      style={{
                        padding: '6px 12px', borderRadius: 20, fontSize: 13, cursor: 'pointer',
                        background: profile.expertise.includes(skill) ? 'var(--teal-700)' : 'var(--slate-100)',
                        color: profile.expertise.includes(skill) ? 'white' : 'var(--slate-600)',
                        border: 'none'
                      }}
                    >
                      {skill}
                    </button>
                  ))}
                </div>
              ) : (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {profile.expertise.map(skill => (
                    <span key={skill} className="tag">{skill}</span>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
        
        {isEditing && (
          <div style={{ marginTop: 24, display: 'flex', justifyContent: 'flex-end', gap: 12 }}>
            <button className="btn btn-secondary" onClick={() => setIsEditing(false)}>Cancel</button>
            <button className="btn btn-gold" onClick={() => setIsEditing(false)}>Save Profile</button>
          </div>
        )}
      </>
    );
  };
  
  // ============================================
  // MESSAGES VIEW
  // ============================================
  
  const MessagesView = () => {
    const [selectedMessage, setSelectedMessage] = useState(null);
    const [composing, setComposing] = useState(false);
    
    return (
      <>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
          <div>
            <h2 style={{ fontSize: 24, fontWeight: 700, margin: 0 }}>Messages</h2>
            <p style={{ color: 'var(--slate-500)', marginTop: 4 }}>Communicate with Captains and fellow Fellows</p>
          </div>
          <button className="btn btn-gold" onClick={() => setComposing(true)}>
            <Plus size={16} /> New Message
          </button>
        </div>
        
        <div className="card">
          <div className="card-body" style={{ padding: 0 }}>
            {messages.map(msg => (
              <div 
                key={msg.id}
                onClick={() => setSelectedMessage(msg)}
                style={{
                  padding: 16,
                  borderBottom: '1px solid var(--slate-200)',
                  cursor: 'pointer',
                  background: !msg.read ? 'var(--blue-50)' : 'white',
                  display: 'flex', alignItems: 'flex-start', gap: 12
                }}
              >
                <div style={{
                  width: 40, height: 40, borderRadius: '50%',
                  background: msg.fromRole === 'captain' ? 'linear-gradient(135deg, #f97316, #ea580c)' : 'linear-gradient(135deg, #d4a84b, #f0d080)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: 'white', fontWeight: 600, fontSize: 14
                }}>
                  {getInitials(msg.from)}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ fontWeight: !msg.read ? 700 : 500 }}>{msg.from}</div>
                    <div style={{ fontSize: 12, color: 'var(--slate-500)' }}>{msg.date}</div>
                  </div>
                  <div style={{ fontWeight: !msg.read ? 600 : 400, marginTop: 2 }}>{msg.subject}</div>
                  <div style={{ fontSize: 13, color: 'var(--slate-500)', marginTop: 4 }}>{msg.preview}</div>
                </div>
                {!msg.read && <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--blue-500)' }} />}
              </div>
            ))}
          </div>
        </div>
        
        {composing && (
          <div className="modal-overlay" onClick={() => setComposing(false)}>
            <div className="modal" style={{ maxWidth: 600 }} onClick={e => e.stopPropagation()}>
              <div className="modal-header">
                <div className="modal-title">New Message</div>
                <button className="modal-close" onClick={() => setComposing(false)}><X size={18} /></button>
              </div>
              <div className="modal-body">
                <div className="form-group">
                  <label className="form-label">To</label>
                  <select className="form-input">
                    <option>Select recipient...</option>
                    <optgroup label="Captains">
                      <option>Jen Parker</option>
                      <option>Sarah Mitchell</option>
                    </optgroup>
                    <optgroup label="Fellows">
                      {fellows.filter(f => f.id !== 'f1').map(f => (
                        <option key={f.id}>{f.name}</option>
                      ))}
                    </optgroup>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Subject</label>
                  <input className="form-input" placeholder="Message subject..." />
                </div>
                <div className="form-group">
                  <label className="form-label">Message</label>
                  <textarea className="form-input form-textarea" placeholder="Write your message..." style={{ minHeight: 150 }} />
                </div>
              </div>
              <div className="modal-footer">
                <button className="btn btn-secondary" onClick={() => setComposing(false)}>Cancel</button>
                <button className="btn btn-gold"><Send size={16} /> Send Message</button>
              </div>
            </div>
          </div>
        )}
      </>
    );
  };
  
  // ============================================
  // FELLOW PROFILE VIEW (when clicking on a fellow)
  // ============================================
  
  const FellowProfileView = () => {
    if (!selectedFellow) return null;
    
    return (
      <>
        <button className="btn btn-ghost" onClick={() => { setSelectedFellow(null); setActiveView('fellows'); }} style={{ marginBottom: 16 }}>
          ← Back to Directory
        </button>
        
        <div className="card" style={{ marginBottom: 24 }}>
          <div className="card-body" style={{ display: 'flex', gap: 24, alignItems: 'flex-start' }}>
            <div style={{
              width: 120, height: 120, borderRadius: '50%',
              background: 'linear-gradient(135deg, #d4a84b, #f0d080)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 36, fontWeight: 700, color: 'white'
            }}>
              {getInitials(selectedFellow.name)}
            </div>
            <div style={{ flex: 1 }}>
              <h2 style={{ fontSize: 24, fontWeight: 700, margin: 0 }}>{selectedFellow.name}</h2>
              <p style={{ color: 'var(--slate-500)', margin: '4px 0' }}>{selectedFellow.school} • {selectedFellow.location || 'Location not set'}</p>
              <div style={{ display: 'flex', gap: 16, marginTop: 16 }}>
                <div style={{ textAlign: 'center', padding: '8px 16px', background: 'var(--slate-50)', borderRadius: 8 }}>
                  <div style={{ fontSize: 20, fontWeight: 700 }}>{selectedFellow.completedProjects}</div>
                  <div style={{ fontSize: 12, color: 'var(--slate-500)' }}>Projects</div>
                </div>
                <div style={{ textAlign: 'center', padding: '8px 16px', background: 'var(--slate-50)', borderRadius: 8 }}>
                  <div style={{ fontSize: 20, fontWeight: 700 }}>{selectedFellow.avgRating}/5</div>
                  <div style={{ fontSize: 12, color: 'var(--slate-500)' }}>Avg Rating</div>
                </div>
                <div style={{ textAlign: 'center', padding: '8px 16px', background: selectedFellow.availability === 'High' ? 'var(--green-50)' : 'var(--amber-50)', borderRadius: 8 }}>
                  <div style={{ fontSize: 20, fontWeight: 700, color: selectedFellow.availability === 'High' ? 'var(--green-600)' : 'var(--amber-600)' }}>
                    {selectedFellow.availability === 'High' ? 'Available' : 'Busy'}
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--slate-500)' }}>Status</div>
                </div>
              </div>
            </div>
            <button className="btn btn-gold" onClick={() => { setComposing && setShowModal('compose-message'); }}>
              <MessageCircle size={16} /> Send Message
            </button>
          </div>
        </div>
        
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
          <div className="card">
            <div className="card-header"><div className="card-title">Skills</div></div>
            <div className="card-body">
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {selectedFellow.skills?.map(skill => (
                  <span key={skill} className="tag">{skill}</span>
                ))}
              </div>
            </div>
          </div>
          <div className="card">
            <div className="card-header"><div className="card-title">Interests</div></div>
            <div className="card-body">
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {selectedFellow.interests?.map(interest => (
                  <span key={interest} className="tag" style={{ background: 'var(--gold-100)', color: 'var(--gold-700)' }}>{interest}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </>
    );
  };
  
  // ============================================
  // ITEAM VIEWS
  // ============================================
  
  const ITeamDashboard = () => {
    const mySubmissions = projects.filter(p => p.sponsor === 'James Liu' || p.sponsor === 'Drew Martinez');
    
    return (
      <>
        <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
          <div className="stat-card">
            <div className="stat-value">{mySubmissions.filter(p => p.status === 'assigned').length}</div>
            <div className="stat-label">Active Projects</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">{mySubmissions.filter(p => p.status === 'completed').length}</div>
            <div className="stat-label">Completed</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">4.6</div>
            <div className="stat-label">Avg. Quality Score</div>
          </div>
        </div>
        
        <div className="card" style={{ background: 'linear-gradient(135deg, var(--teal-900), var(--teal-800))', color: 'white', marginBottom: 24 }}>
          <div className="card-body" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 4 }}>Need help with research or analysis?</h3>
              <p style={{ fontSize: 14, color: 'var(--slate-300)' }}>Submit a project and get matched with a Fellow.</p>
            </div>
            <button className="btn btn-gold" onClick={() => setShowModal('submit-project')}>
              <Plus size={16} /> Submit Project
            </button>
          </div>
        </div>
        
        <div className="card">
          <div className="card-header">
            <div className="card-title">My Projects</div>
          </div>
          <div className="card-body">
            {mySubmissions.slice(0, 4).map(project => (
              <div key={project.id} className={`project-card ${project.status}`}>
                <div className="project-header">
                  <div>
                    <div className="project-title">{project.title}</div>
                    <span className="project-type">{project.type}</span>
                  </div>
                  <span className={`status-badge ${project.status}`}>
                    {project.status === 'draft' && 'Draft'}
                    {project.status === 'open' && 'Open'}
                    {project.status === 'assigned' && 'In Progress'}
                    {project.status === 'at-risk' && 'At Risk'}
                    {project.status === 'completed' && 'Completed'}
                  </span>
                </div>
                <div className="project-meta">
                  {project.assignedTo && (
                    <div className="project-meta-item"><Users size={14} /> {project.assignedTo.join(', ')}</div>
                  )}
                  <div className="project-meta-item"><Calendar size={14} /> Due {project.dueDate}</div>
                </div>
                {project.status === 'completed' && project.feedback && (
                  <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
                    <button className="btn btn-sm btn-outline" onClick={() => setShowModal('give-feedback')}>
                      <Star size={14} /> Give Feedback
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </>
    );
  };
  
  const SubmitProjectForm = () => {
    return (
      <div className="card" style={{ maxWidth: 700 }}>
        <div className="card-header">
          <div className="card-title"><Plus size={18} /> Submit a Project Request</div>
        </div>
        <div className="card-body">
          <div className="form-group">
            <label className="form-label">Project Title *</label>
            <input className="form-input" placeholder="e.g., Climate Tech Market Map" />
          </div>
          
          <div className="form-group">
            <label className="form-label">Description *</label>
            <textarea className="form-input form-textarea" placeholder="Describe the project scope, goals, and expected deliverables..." />
          </div>
          
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Project Type *</label>
              <select className="form-input">
                <option>Select type...</option>
                {projectTypes.map(type => <option key={type}>{type}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Effort Level *</label>
              <select className="form-input">
                <option>Light (1-5 hrs)</option>
                <option>Medium (5-15 hrs)</option>
                <option>Heavy (15+ hrs)</option>
              </select>
            </div>
          </div>
          
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Start Date</label>
              <input className="form-input" type="date" />
            </div>
            <div className="form-group">
              <label className="form-label">Due Date *</label>
              <input className="form-input" type="date" />
            </div>
          </div>
          
          <div className="form-group">
            <label className="form-label">Required Skills</label>
            <input className="form-input" placeholder="e.g., Research, Financial Modeling, Python" />
          </div>
          
          <div className="form-group">
            <label className="form-label">Preferred Fellow(s)</label>
            <input className="form-input" placeholder="Optional - leave blank for Captains to assign" />
          </div>
          
          <div className="form-group">
            <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
              <input type="checkbox" />
              <span style={{ fontSize: 14 }}>Good for new Fellows (simpler scope, more guidance available)</span>
            </label>
          </div>
          
          <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end', marginTop: 24 }}>
            <button className="btn btn-secondary">Save Draft</button>
            <button className="btn btn-gold"><Send size={16} /> Submit Request</button>
          </div>
        </div>
      </div>
    );
  };
  
  const ProjectPipeline = () => {
    const statuses = [
      { key: 'draft', label: 'Draft', color: 'var(--slate-400)' },
      { key: 'open', label: 'Open', color: 'var(--blue-500)' },
      { key: 'assigned', label: 'In Progress', color: 'var(--gold-500)' },
      { key: 'at-risk', label: 'At Risk', color: 'var(--red-500)' },
      { key: 'completed', label: 'Completed', color: 'var(--green-500)' },
    ];
    
    return (
      <>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 24 }}>
          <div className="tabs">
            <button className={`tab ${pipelineView === 'kanban' ? 'active' : ''}`} onClick={() => setPipelineView('kanban')}>Kanban</button>
            <button className={`tab ${pipelineView === 'list' ? 'active' : ''}`} onClick={() => setPipelineView('list')}>List</button>
          </div>
          {userRole === 'iteam' && (
            <button className="btn btn-gold" onClick={() => setShowModal('submit-project')}>
              <Plus size={16} /> New Project
            </button>
          )}
        </div>
        
        <div className="kanban-board">
          {statuses.map(status => {
            const statusProjects = projects.filter(p => p.status === status.key);
            return (
              <div key={status.key} className="kanban-column">
                <div className="kanban-header">
                  <div className="kanban-title">
                    <span style={{ width: 8, height: 8, borderRadius: '50%', background: status.color }} />
                    {status.label}
                  </div>
                  <span className="kanban-count">{statusProjects.length}</span>
                </div>
                <div className="kanban-body">
                  {statusProjects.map(project => (
                    <div key={project.id} className={`kanban-card ${project.status === 'at-risk' ? 'at-risk' : ''}`}>
                      <div className="kanban-card-title">{project.title}</div>
                      <div className="kanban-card-type">{project.type} · {project.effort}</div>
                      <div className="kanban-card-meta">
                        {project.assignedTo ? (
                          <>
                            <div className="kanban-card-avatar">{getInitials(project.assignedTo[0])}</div>
                            <span>{project.assignedTo[0].split(' ')[0]}</span>
                          </>
                        ) : (
                          <span style={{ color: 'var(--slate-400)' }}>Unassigned</span>
                        )}
                        {project.dueDate && <span>· {project.dueDate}</span>}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </>
    );
  };
  
  // ============================================
  // CAPTAIN VIEWS
  // ============================================
  
  const CaptainDashboard = () => {
    return (
      <>
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-value">{programMetrics.activeFellows}</div>
            <div className="stat-label">Active Fellows</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">{programMetrics.activeProjects}</div>
            <div className="stat-label">Active Projects</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">{programMetrics.onTimeRate}%</div>
            <div className="stat-label">On-Time Rate</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">{programMetrics.avgFeedbackScore}</div>
            <div className="stat-label">Avg. Feedback</div>
          </div>
        </div>
        
        <div className="two-col-grid">
          <div>
            {/* At Risk Projects */}
            <div className="card">
              <div className="card-header">
                <div className="card-title"><AlertTriangle size={18} color="var(--red-500)" /> At Risk</div>
              </div>
              <div className="card-body">
                {projects.filter(p => p.status === 'at-risk').map(project => (
                  <div key={project.id} className="project-card at-risk">
                    <div className="project-header">
                      <div className="project-title">{project.title}</div>
                      <span className="status-badge at-risk">At Risk</span>
                    </div>
                    <div style={{ fontSize: 13, color: 'var(--red-500)', marginBottom: 8 }}>{project.riskReason}</div>
                    <div className="project-meta">
                      <div className="project-meta-item"><Users size={14} /> {project.assignedTo?.join(', ')}</div>
                      <div className="project-meta-item"><Calendar size={14} /> Due {project.dueDate}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Open Projects Needing Assignment */}
            <div className="card">
              <div className="card-header">
                <div className="card-title"><Target size={18} /> Needs Assignment</div>
              </div>
              <div className="card-body">
                {projects.filter(p => p.status === 'open').map(project => (
                  <div key={project.id} className="project-card open">
                    <div className="project-header">
                      <div className="project-title">{project.title}</div>
                      <button className="btn btn-sm btn-gold" onClick={() => setShowModal('assign-project')}>Assign</button>
                    </div>
                    <div className="project-meta">
                      <div className="project-meta-item">{project.sponsor} · {project.sponsorTeam}</div>
                      <div className="project-meta-item"><Clock size={14} /> {project.estimatedHours} hrs</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          <div>
            {/* Top Teams */}
            <div className="card">
              <div className="card-header">
                <div className="card-title"><Briefcase size={18} /> iTeam Usage</div>
              </div>
              <div className="card-body">
                {programMetrics.topTeams.map((team, i) => (
                  <div key={team.name} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 0', borderBottom: i < 2 ? '1px solid var(--slate-100)' : 'none' }}>
                    <div style={{ width: 24, height: 24, borderRadius: '50%', background: 'var(--slate-200)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 600 }}>{i + 1}</div>
                    <div style={{ flex: 1, fontWeight: 500 }}>{team.name}</div>
                    <div style={{ fontWeight: 700 }}>{team.projects} projects</div>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Fellows with Capacity */}
            <div className="card">
              <div className="card-header">
                <div className="card-title"><Hand size={18} /> Available Capacity</div>
              </div>
              <div className="card-body">
                {fellows.filter(f => f.activeProjects < 2).slice(0, 4).map(fellow => (
                  <div key={fellow.id} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 0', borderBottom: '1px solid var(--slate-100)' }}>
                    <div className="submitter-avatar">{getInitials(fellow.name)}</div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 600, fontSize: 13 }}>{fellow.name}</div>
                      <div style={{ fontSize: 11, color: 'var(--slate-500)' }}>{fellow.activeProjects} active · {fellow.availability}</div>
                    </div>
                    <div style={{ fontSize: 12, color: 'var(--green-500)', fontWeight: 600 }}>Available</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </>
    );
  };
  
  const WorkloadView = () => {
    return (
      <>
        <div className="card">
          <div className="card-header">
            <div className="card-title">Fellow Workload</div>
          </div>
          <div className="card-body">
            <div className="workload-chart">
              {fellows.map(fellow => {
                const load = fellow.activeProjects;
                const percent = Math.min((load / 3) * 100, 100);
                const level = load === 0 ? 'low' : load <= 2 ? 'medium' : 'high';
                return (
                  <div key={fellow.id} className="workload-row">
                    <div className="workload-name">{fellow.name}</div>
                    <div className="workload-bar-container">
                      <div className={`workload-bar ${level}`} style={{ width: `${percent}%` }} />
                    </div>
                    <div className="workload-label">{fellow.activeProjects} projects</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </>
    );
  };
  
  const ManageFellows = () => {
    return (
      <>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
          <div>
            <h2 style={{ fontSize: 20, fontWeight: 700, margin: 0 }}>Fellows Directory</h2>
            <div style={{ color: 'var(--slate-500)', marginTop: 4 }}>{fellows.length} Fellows in program</div>
          </div>
          {userRole === 'captain' && (
            <button className="btn btn-gold"><Plus size={16} /> Add Fellow</button>
          )}
        </div>
        
        {/* Legend */}
        <div style={{ display: 'flex', gap: 16, marginBottom: 16, fontSize: 13, color: 'var(--slate-500)' }}>
          <span><span style={{ color: 'var(--green-500)', fontWeight: 600 }}>●</span> Available = has capacity for more projects</span>
          <span><span style={{ color: 'var(--amber-500)', fontWeight: 600 }}>●</span> Busy = currently at capacity</span>
        </div>
        
        <div className="fellow-grid">
          {fellows.map(fellow => (
            <div 
              key={fellow.id} 
              className="fellow-card"
              onClick={() => viewFellowProfile(fellow)}
              style={{ cursor: 'pointer', transition: 'transform 0.2s, box-shadow 0.2s' }}
              onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}
            >
              <div className="fellow-header">
                <div className="fellow-avatar">{getInitials(fellow.name)}</div>
                <div>
                  <div className="fellow-name">{fellow.name}</div>
                  <div className="fellow-school">{fellow.school}</div>
                </div>
              </div>
              <div className="fellow-stats">
                <div className="fellow-stat">
                  <div className="fellow-stat-value">{fellow.activeProjects}</div>
                  <div className="fellow-stat-label">Active</div>
                </div>
                <div className="fellow-stat">
                  <div className="fellow-stat-value">{fellow.avgRating}/5</div>
                  <div className="fellow-stat-label">Rating</div>
                </div>
                <div className="fellow-stat">
                  <div className="fellow-stat-value" style={{ 
                    color: fellow.availability === 'High' ? 'var(--green-600)' : 'var(--amber-600)'
                  }}>
                    {fellow.availability === 'High' ? 'Available' : 'Busy'}
                  </div>
                  <div className="fellow-stat-label">Status</div>
                </div>
              </div>
              <div className="fellow-skills">
                {fellow.skills?.slice(0, 3).map(s => <span key={s} className="tag">{s}</span>)}
              </div>
              {fellow.raiseHand && (
                <div style={{ 
                  marginTop: 8, padding: '4px 8px', background: 'var(--green-100)', 
                  color: 'var(--green-700)', borderRadius: 4, fontSize: 12, 
                  display: 'flex', alignItems: 'center', gap: 4
                }}>
                  <Hand size={12} /> Hand Raised - Ready for work
                </div>
              )}
            </div>
          ))}
        </div>
      </>
    );
  };
  
  // ============================================
  // ADMIN VIEW (Captain Only)
  // ============================================
  
  const AdminView = () => {
    const [activeTab, setActiveTab] = useState('content');
    
    return (
      <>
        <div style={{ marginBottom: 24 }}>
          <p style={{ color: 'var(--slate-500)' }}>Manage program content, learning resources, and system settings.</p>
        </div>
        
        {/* Admin Tabs */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 24, borderBottom: '1px solid var(--slate-200)', paddingBottom: 16 }}>
          <button 
            className={`btn ${activeTab === 'content' ? 'btn-gold' : 'btn-ghost'}`}
            onClick={() => setActiveTab('content')}
          >
            <BookOpen size={16} /> Learning Content
          </button>
          <button 
            className={`btn ${activeTab === 'projects' ? 'btn-gold' : 'btn-ghost'}`}
            onClick={() => setActiveTab('projects')}
          >
            <FolderKanban size={16} /> Project Templates
          </button>
          <button 
            className={`btn ${activeTab === 'settings' ? 'btn-gold' : 'btn-ghost'}`}
            onClick={() => setActiveTab('settings')}
          >
            <Settings size={16} /> Program Settings
          </button>
        </div>
        
        {activeTab === 'content' && (
          <>
            {/* Upload Section */}
            <div className="card" style={{ marginBottom: 24 }}>
              <div className="card-header">
                <div className="card-title"><Plus size={18} /> Add Learning Resource</div>
              </div>
              <div className="card-body">
                <div className="form-row">
                  <div className="form-group" style={{ flex: 2 }}>
                    <label className="form-label">Resource Title *</label>
                    <input className="form-input" placeholder="e.g., Introduction to Deal Sourcing" />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Module *</label>
                    <select className="form-input">
                      <option>VC Fundamentals</option>
                      <option>The AVG Model</option>
                      <option>Customer Personas</option>
                      <option>Products & Funds</option>
                      <option>Sales & Fundraising</option>
                      <option>+ Add New Module</option>
                    </select>
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Type *</label>
                    <select className="form-input">
                      <option>Reading</option>
                      <option>Guide</option>
                      <option>Video</option>
                      <option>Slide Deck</option>
                      <option>Case Study</option>
                      <option>Spreadsheet</option>
                      <option>Playbook</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Duration</label>
                    <input className="form-input" placeholder="e.g., 20 min" />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Order in Module</label>
                    <input className="form-input" type="number" placeholder="1" />
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Description</label>
                  <textarea className="form-input form-textarea" placeholder="Brief description of what this resource covers..." />
                </div>
                <div className="form-group">
                  <label className="form-label">Upload File or Enter URL</label>
                  <div style={{ display: 'flex', gap: 12 }}>
                    <div style={{ 
                      flex: 1, padding: 24, border: '2px dashed var(--slate-300)', borderRadius: 8, 
                      textAlign: 'center', cursor: 'pointer', background: 'var(--slate-50)'
                    }}>
                      <FileText size={32} style={{ color: 'var(--slate-400)', marginBottom: 8 }} />
                      <div style={{ fontWeight: 600, marginBottom: 4 }}>Drop file here or click to upload</div>
                      <div style={{ fontSize: 12, color: 'var(--slate-500)' }}>PDF, DOCX, PPTX, MP4 up to 100MB</div>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 8 }}>
                      <span style={{ color: 'var(--slate-400)', fontSize: 13 }}>OR</span>
                    </div>
                    <div style={{ flex: 1 }}>
                      <input className="form-input" placeholder="https://..." style={{ marginBottom: 8 }} />
                      <div style={{ fontSize: 12, color: 'var(--slate-500)' }}>Link to external resource (Google Doc, video, etc.)</div>
                    </div>
                  </div>
                </div>
                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 12, marginTop: 16 }}>
                  <button className="btn btn-secondary">Save as Draft</button>
                  <button className="btn btn-gold"><Plus size={16} /> Add Resource</button>
                </div>
              </div>
            </div>
            
            {/* Existing Content */}
            <div className="card">
              <div className="card-header">
                <div className="card-title">Manage Learning Modules</div>
              </div>
              <div className="card-body">
                {learningModules.map(module => (
                  <div key={module.id} style={{ 
                    padding: 16, background: 'var(--slate-50)', borderRadius: 8, marginBottom: 12,
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <div style={{ cursor: 'grab', color: 'var(--slate-400)' }}>⋮⋮</div>
                      <div>
                        <div style={{ fontWeight: 600 }}>{module.name}</div>
                        <div style={{ fontSize: 13, color: 'var(--slate-500)' }}>{module.resourceCount} resources</div>
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: 8 }}>
                      <button className="btn btn-sm btn-ghost">Edit</button>
                      <button className="btn btn-sm btn-ghost" style={{ color: 'var(--red-500)' }}>Delete</button>
                    </div>
                  </div>
                ))}
                <button className="btn btn-outline" style={{ width: '100%', marginTop: 8 }}>
                  <Plus size={16} /> Add New Module
                </button>
              </div>
            </div>
          </>
        )}
        
        {activeTab === 'projects' && (
          <div className="card">
            <div className="card-header">
              <div className="card-title">Project Templates</div>
              <button className="btn btn-sm btn-gold"><Plus size={16} /> New Template</button>
            </div>
            <div className="card-body">
              <p style={{ color: 'var(--slate-500)', marginBottom: 16 }}>Create reusable project templates for common iTeam requests.</p>
              {['Market Map Template', 'Company Brief Template', 'Competitive Analysis Template'].map((template, i) => (
                <div key={i} style={{ 
                  padding: 16, background: 'var(--slate-50)', borderRadius: 8, marginBottom: 12,
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between'
                }}>
                  <div>
                    <div style={{ fontWeight: 600 }}>{template}</div>
                    <div style={{ fontSize: 13, color: 'var(--slate-500)' }}>Used 12 times</div>
                  </div>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <button className="btn btn-sm btn-ghost">Edit</button>
                    <button className="btn btn-sm btn-outline">Duplicate</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
        
        {activeTab === 'settings' && (
          <div className="card">
            <div className="card-header">
              <div className="card-title">Program Settings</div>
            </div>
            <div className="card-body">
              <div className="form-group">
                <label className="form-label">Program Name</label>
                <input className="form-input" defaultValue="AV Fellows 2026" />
              </div>
              <div className="form-group">
                <label className="form-label">Program Start Date</label>
                <input className="form-input" type="date" defaultValue="2026-01-15" />
              </div>
              <div className="form-group">
                <label className="form-label">Program End Date</label>
                <input className="form-input" type="date" defaultValue="2026-12-15" />
              </div>
              <div className="form-group">
                <label className="form-label">Max Projects per Fellow</label>
                <input className="form-input" type="number" defaultValue="3" />
              </div>
              <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 16 }}>
                <button className="btn btn-gold">Save Settings</button>
              </div>
            </div>
          </div>
        )}
      </>
    );
  };
  
  // ============================================
  // UNASSIGNED PROJECTS VIEW (Captains)
  // ============================================
  
  const UnassignedProjectsView = () => {
    const unassignedProjects = projects.filter(p => p.status === 'open' || p.status === 'draft');
    
    const getDaysAgo = (date) => {
      const now = new Date();
      const submitted = new Date(date || now);
      const diff = Math.floor((now - submitted) / (1000 * 60 * 60 * 24));
      return diff;
    };
    
    const getAgingColor = (days) => {
      if (days <= 3) return 'var(--green-500)';
      if (days <= 7) return 'var(--amber-500)';
      return 'var(--red-500)';
    };
    
    return (
      <>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
          <div>
            <h2 style={{ fontSize: 24, fontWeight: 700, margin: 0, color: 'var(--red-600)' }}>
              <AlertTriangle size={24} style={{ marginRight: 8, verticalAlign: 'middle' }} />
              {unassignedProjects.length} Projects Awaiting Assignment
            </h2>
            <p style={{ color: 'var(--slate-500)', marginTop: 4 }}>Projects submitted by AV team members that need Fellows assigned</p>
          </div>
        </div>
        
        {/* Fellows who raised hand */}
        <div className="card" style={{ marginBottom: 24, background: 'var(--green-50)', borderColor: 'var(--green-200)' }}>
          <div className="card-body">
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <Hand size={20} style={{ color: 'var(--green-600)' }} />
              <div>
                <div style={{ fontWeight: 600, color: 'var(--green-700)' }}>Fellows Ready for Work</div>
                <div style={{ fontSize: 13, color: 'var(--green-600)' }}>
                  {fellows.filter(f => f.raiseHand).map(f => f.name).join(', ') || 'No Fellows have raised their hand'}
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {unassignedProjects.map(project => {
          const daysAgo = getDaysAgo(project.submissionDate);
          return (
            <div key={project.id} className="project-card" style={{ borderLeftColor: getAgingColor(daysAgo) }}>
              <div className="project-header">
                <div>
                  <div className="project-title">{project.title}</div>
                  <span className="project-type">{project.type}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ 
                    fontSize: 12, padding: '4px 8px', borderRadius: 4,
                    background: getAgingColor(daysAgo), color: 'white'
                  }}>
                    {daysAgo === 0 ? 'Today' : `${daysAgo} days ago`}
                  </span>
                  <span className={`status-badge ${project.status}`}>{project.status}</span>
                </div>
              </div>
              <div className="project-description">{project.description}</div>
              <div className="project-meta">
                <div className="project-meta-item"><Calendar size={14} /> Start: {project.assignmentDate || 'ASAP'}</div>
                <div className="project-meta-item"><Calendar size={14} /> Due: {project.dueDate}</div>
                <div className="project-meta-item"><Clock size={14} /> {project.estimatedHours} hrs ({project.effort})</div>
              </div>
              <div className="project-footer">
                <div className="submitter">
                  <div className="submitter-avatar">{getInitials(project.sponsor)}</div>
                  <div>
                    <div className="submitter-name">{project.sponsor}</div>
                    <div className="submitter-team">{project.sponsorTeam}</div>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 8 }}>
                  <select className="form-input" style={{ width: 180 }}>
                    <option>Assign to Fellow...</option>
                    {fellows.map(f => (
                      <option key={f.id}>{f.name} ({f.availability === 'High' ? 'Available' : 'Busy'})</option>
                    ))}
                  </select>
                  <button className="btn btn-sm btn-gold">Assign</button>
                </div>
              </div>
            </div>
          );
        })}
      </>
    );
  };
  
  // ============================================
  // LEARNING ADMIN VIEW (Captains)
  // ============================================
  
  const LearningAdminView = () => {
    return (
      <>
        <div style={{ marginBottom: 24 }}>
          <h2 style={{ fontSize: 24, fontWeight: 700, margin: 0 }}>Learning Progress</h2>
          <p style={{ color: 'var(--slate-500)', marginTop: 4 }}>Track which Fellows have completed which parts of the curriculum</p>
        </div>
        
        {/* Summary Stats */}
        <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(4, 1fr)', marginBottom: 24 }}>
          <div className="stat-card">
            <div className="stat-value">87%</div>
            <div className="stat-label">Week 1 Complete</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">62%</div>
            <div className="stat-label">Week 2 Complete</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">5</div>
            <div className="stat-label">Reflections Pending</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">2</div>
            <div className="stat-label">Behind Schedule</div>
          </div>
        </div>
        
        {/* Fellow Progress Table */}
        <div className="card">
          <div className="card-header">
            <div className="card-title">Fellow Progress by Module</div>
          </div>
          <div className="card-body" style={{ padding: 0 }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ background: 'var(--slate-50)' }}>
                  <th style={{ padding: 12, textAlign: 'left', borderBottom: '1px solid var(--slate-200)' }}>Fellow</th>
                  {learningModules.map(m => (
                    <th key={m.id} style={{ padding: 12, textAlign: 'center', borderBottom: '1px solid var(--slate-200)', fontSize: 12 }}>
                      Week {m.id}
                    </th>
                  ))}
                  <th style={{ padding: 12, textAlign: 'center', borderBottom: '1px solid var(--slate-200)' }}>Overall</th>
                </tr>
              </thead>
              <tbody>
                {fellows.map((fellow, idx) => (
                  <tr key={fellow.id} style={{ background: idx % 2 === 0 ? 'white' : 'var(--slate-50)' }}>
                    <td style={{ padding: 12, borderBottom: '1px solid var(--slate-200)' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <div style={{
                          width: 32, height: 32, borderRadius: '50%',
                          background: 'linear-gradient(135deg, #d4a84b, #f0d080)',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          color: 'white', fontWeight: 600, fontSize: 11
                        }}>{getInitials(fellow.name)}</div>
                        {fellow.name}
                      </div>
                    </td>
                    <td style={{ padding: 12, textAlign: 'center', borderBottom: '1px solid var(--slate-200)' }}>
                      <CheckCircle size={18} style={{ color: 'var(--green-500)' }} />
                    </td>
                    <td style={{ padding: 12, textAlign: 'center', borderBottom: '1px solid var(--slate-200)' }}>
                      {idx < 5 ? <CheckCircle size={18} style={{ color: 'var(--green-500)' }} /> : <Circle size={18} style={{ color: 'var(--amber-400)' }} />}
                    </td>
                    <td style={{ padding: 12, textAlign: 'center', borderBottom: '1px solid var(--slate-200)' }}>
                      <Circle size={18} style={{ color: 'var(--slate-300)' }} />
                    </td>
                    <td style={{ padding: 12, textAlign: 'center', borderBottom: '1px solid var(--slate-200)' }}>
                      <Circle size={18} style={{ color: 'var(--slate-300)' }} />
                    </td>
                    <td style={{ padding: 12, textAlign: 'center', borderBottom: '1px solid var(--slate-200)' }}>
                      <Circle size={18} style={{ color: 'var(--slate-300)' }} />
                    </td>
                    <td style={{ padding: 12, textAlign: 'center', borderBottom: '1px solid var(--slate-200)' }}>
                      <div style={{ 
                        width: 48, height: 24, background: 'var(--slate-200)', borderRadius: 12,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: 11, fontWeight: 600, margin: '0 auto'
                      }}>
                        {idx < 5 ? '40%' : '20%'}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </>
    );
  };
  
  // ============================================
  // MODALS
  // ============================================
  
  const SubmitProjectModal = () => (
    <div className="modal-overlay" onClick={() => setShowModal(null)}>
      <div className="modal" style={{ maxWidth: 640 }} onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-title">Submit Project Request</div>
          <button className="modal-close" onClick={() => setShowModal(null)}><X size={18} /></button>
        </div>
        <div className="modal-body">
          <div className="form-group">
            <label className="form-label">Project Title *</label>
            <input className="form-input" placeholder="e.g., Climate Tech Market Map" />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Type *</label>
              <select className="form-input">
                {projectTypes.map(t => <option key={t}>{t}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Effort *</label>
              <select className="form-input">
                <option>Light</option>
                <option>Medium</option>
                <option>Heavy</option>
              </select>
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Description *</label>
            <textarea className="form-input form-textarea" placeholder="Describe scope and deliverables..." />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Due Date *</label>
              <input className="form-input" type="date" />
            </div>
            <div className="form-group">
              <label className="form-label">Skills Needed</label>
              <input className="form-input" placeholder="Research, Python..." />
            </div>
          </div>
        </div>
        <div className="modal-footer">
          <button className="btn btn-secondary" onClick={() => setShowModal(null)}>Cancel</button>
          <button className="btn btn-gold"><Send size={16} /> Submit</button>
        </div>
      </div>
    </div>
  );
  
  const GiveFeedbackModal = () => {
    const [quality, setQuality] = useState(0);
    const [timeliness, setTimeliness] = useState(0);
    const [communication, setCommunication] = useState(0);
    
    return (
      <div className="modal-overlay" onClick={() => setShowModal(null)}>
        <div className="modal" onClick={e => e.stopPropagation()}>
          <div className="modal-header">
            <div className="modal-title">Project Feedback</div>
            <button className="modal-close" onClick={() => setShowModal(null)}><X size={18} /></button>
          </div>
          <div className="modal-body">
            <div className="form-group">
              <label className="form-label">Quality of Work</label>
              <div className="rating-input">
                {[1,2,3,4,5].map(n => (
                  <button key={n} className={`rating-btn ${quality === n ? 'selected' : ''}`} onClick={() => setQuality(n)}>{n}</button>
                ))}
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Timeliness</label>
              <div className="rating-input">
                {[1,2,3,4,5].map(n => (
                  <button key={n} className={`rating-btn ${timeliness === n ? 'selected' : ''}`} onClick={() => setTimeliness(n)}>{n}</button>
                ))}
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Communication</label>
              <div className="rating-input">
                {[1,2,3,4,5].map(n => (
                  <button key={n} className={`rating-btn ${communication === n ? 'selected' : ''}`} onClick={() => setCommunication(n)}>{n}</button>
                ))}
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Would you request this Fellow again?</label>
              <div style={{ display: 'flex', gap: 12 }}>
                <button className="btn btn-outline"><ThumbsUp size={16} /> Yes</button>
                <button className="btn btn-outline"><ThumbsDown size={16} /> No</button>
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Comments</label>
              <textarea className="form-input form-textarea" placeholder="Quick feedback for the Fellow..." />
            </div>
          </div>
          <div className="modal-footer">
            <button className="btn btn-secondary" onClick={() => setShowModal(null)}>Cancel</button>
            <button className="btn btn-gold">Submit Feedback</button>
          </div>
        </div>
      </div>
    );
  };
  
  // ============================================
  // RENDER
  // ============================================
  
  const renderView = () => {
    switch(activeView) {
      case 'dashboard': return <FellowDashboard />;
      case 'my-projects': return <FellowDashboard />;
      case 'available': return <AvailableWork />;
      case 'learning': return <LearningView />;
      case 'fellows': return <ManageFellows />;
      case 'profile': return <ProfileView />;
      case 'messages': return <MessagesView />;
      case 'fellow-profile': return <FellowProfileView />;
      case 'av-dashboard': return <ITeamDashboard />;
      case 'submit-project': return <SubmitProjectForm />;
      case 'pipeline': return <ProjectPipeline />;
      case 'captain-dashboard': return <CaptainDashboard />;
      case 'unassigned': return <UnassignedProjectsView />;
      case 'fellows-manage': return <ManageFellows />;
      case 'workload': return <WorkloadView />;
      case 'learning-admin': return <LearningAdminView />;
      case 'events': return <CaptainDashboard />;
      case 'admin': return <AdminView />;
      default: return <FellowDashboard />;
    }
  };
  
  const getPageTitle = () => {
    const item = navItems.find(n => n.id === activeView);
    return item ? item.label : 'Dashboard';
  };
  
  const getRoleName = () => {
    if (userRole === 'fellow') return 'Fellow';
    if (userRole === 'av') return 'AV Team';
    return 'Captains';
  };
  
  return (
    <>
      <style>{styles}</style>
      <div className="app-container">
        <aside className="sidebar">
          <div className="sidebar-header">
            <div className="logo">
              <div className="logo-icon"><GraduationCap size={20} /></div>
              <div className="logo-text">
                <div className="logo-title">AV Fellows</div>
                <div className="logo-subtitle">2026 Program</div>
              </div>
            </div>
          </div>
          
          <nav className="nav-section">
            {navItems.map(item => (
              <div key={item.id} className={`nav-item ${activeView === item.id ? 'active' : ''}`} onClick={() => setActiveView(item.id)}>
                <item.icon size={18} />
                <span>{item.label}</span>
                {item.badge && <span className="nav-badge">{item.badge}</span>}
              </div>
            ))}
          </nav>
          
          <div className="sidebar-footer">
            {/* Role Switcher at Bottom */}
            <div className="role-switcher" style={{ marginBottom: 16 }}>
              <button className={`role-option ${userRole === 'fellow' ? 'active' : ''}`} onClick={() => handleRoleSwitch('fellow')}>Fellow</button>
              <button className={`role-option ${userRole === 'av' ? 'active' : ''}`} onClick={() => handleRoleSwitch('av')}>AV</button>
              <button className={`role-option ${userRole === 'captain' ? 'active' : ''}`} onClick={() => handleRoleSwitch('captain')}>Captains</button>
            </div>
            
            <div className="user-card">
              <div className="user-avatar">{userRole === 'captain' ? 'JP' : getInitials(currentUser.name)}</div>
              <div className="user-info">
                <div className="user-name">{userRole === 'captain' ? 'Jen Parker' : currentUser.name}</div>
                <div className="user-role">{getRoleName()}</div>
              </div>
              {isAuthenticated && userRole !== 'fellow' && (
                <button onClick={logout} style={{ 
                  background: 'none', border: 'none', color: 'var(--slate-400)', 
                  cursor: 'pointer', padding: 4, marginLeft: 'auto' 
                }} title="Logout">
                  <X size={16} />
                </button>
              )}
            </div>
          </div>
        </aside>
        
        <main className="main-content">
          <header className="top-bar">
            <h1 className="page-title">{getPageTitle()}</h1>
            <div className="top-bar-actions">
              <button className="icon-btn">
                <Bell size={20} />
                <div className="notification-dot" />
              </button>
            </div>
          </header>
          
          <div className="page-content">
            {renderView()}
          </div>
        </main>
        
        {showModal === 'submit-project' && <SubmitProjectModal />}
        {showModal === 'give-feedback' && <GiveFeedbackModal />}
        
        {/* Password Modal */}
        {showPasswordModal && (
          <div className="modal-overlay" onClick={() => setShowPasswordModal(null)}>
            <div className="modal" style={{ maxWidth: 400 }} onClick={e => e.stopPropagation()}>
              <div className="modal-header" style={{ background: 'var(--teal-900)', color: 'white' }}>
                <div className="modal-title">
                  {showPasswordModal === 'av' ? 'AV Team Access' : 'Captains Access'}
                </div>
                <button className="modal-close" onClick={() => setShowPasswordModal(null)} style={{ color: 'white' }}>
                  <X size={18} />
                </button>
              </div>
              <div className="modal-body">
                <p style={{ color: 'var(--slate-600)', marginBottom: 16 }}>
                  Enter the password to access the {showPasswordModal === 'av' ? 'AV Team' : 'Captains'} dashboard.
                </p>
                <div className="form-group">
                  <label className="form-label">Password</label>
                  <input 
                    className="form-input" 
                    type="password" 
                    placeholder="Enter password..."
                    value={passwordInput}
                    onChange={(e) => setPasswordInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && verifyPassword()}
                    autoFocus
                  />
                  {passwordError && (
                    <div style={{ color: 'var(--red-500)', fontSize: 13, marginTop: 8 }}>
                      {passwordError}
                    </div>
                  )}
                </div>
              </div>
              <div className="modal-footer">
                <button className="btn btn-secondary" onClick={() => setShowPasswordModal(null)}>Cancel</button>
                <button className="btn btn-gold" onClick={verifyPassword}>Access Dashboard</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default FellowsDashboard;
