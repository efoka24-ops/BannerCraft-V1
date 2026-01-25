import type { Template, Profession, Style, Situation } from '@/types';

export const PROFESSIONS: { id: Profession; label: string }[] = [
  { id: 'developer', label: 'Développeur' },
  { id: 'recruiter', label: 'Recruteur' },
  { id: 'marketer', label: 'Marketeur' },
  { id: 'designer', label: 'Designer' },
  { id: 'product_manager', label: 'Product Manager' },
  { id: 'data_scientist', label: 'Data Scientist' },
  { id: 'consultant', label: 'Consultant' },
  { id: 'entrepreneur', label: 'Entrepreneur' },
  { id: 'salesman', label: 'Commercial' },
  { id: 'manager', label: 'Manager' }
];

export const STYLES: { id: Style; label: string }[] = [
  { id: 'minimal', label: 'Minimaliste' },
  { id: 'professional', label: 'Professionnel' },
  { id: 'creative', label: 'Créatif' },
  { id: 'modern', label: 'Moderne' },
  { id: 'corporate', label: 'Corporate' },
  { id: 'bold', label: 'Audacieux' }
];

export const SITUATIONS: { id: Situation; label: string }[] = [
  { id: 'job_seeker', label: 'En recherche d\'emploi' },
  { id: 'freelancer', label: 'Freelancer' },
  { id: 'student', label: 'Étudiant' },
  { id: 'entrepreneur', label: 'Entrepreneur' },
  { id: 'career_change', label: 'Reconversion' },
  { id: 'executive', label: 'Cadre' }
];

export const TEMPLATES: Template[] = [
  // Développeur - LinkedIn
  {
    id: '1',
    name: 'Gradient Violet Dev',
    platform: 'linkedin',
    profession: 'developer',
    style: 'modern',
    situation: 'freelancer',
    isPremium: false,
    gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
  },
  {
    id: '2',
    name: 'Code & Career',
    platform: 'linkedin',
    profession: 'developer',
    style: 'professional',
    situation: 'job_seeker',
    isPremium: false,
    gradient: 'linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)'
  },
  {
    id: '3',
    name: 'Dev Minimal',
    platform: 'linkedin',
    profession: 'developer',
    style: 'minimal',
    situation: 'freelancer',
    isPremium: false,
    gradient: 'linear-gradient(135deg, #ffffff 0%, #f5f5f5 100%)'
  },
  {
    id: '4',
    name: 'Creative Coder',
    platform: 'facebook',
    profession: 'developer',
    style: 'creative',
    situation: 'entrepreneur',
    isPremium: true,
    gradient: 'linear-gradient(135deg, #ff6b9d 0%, #c06c84 100%)'
  },

  // Designer - LinkedIn
  {
    id: '5',
    name: 'Designer Pro',
    platform: 'linkedin',
    profession: 'designer',
    style: 'professional',
    situation: 'freelancer',
    isPremium: false,
    gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'
  },
  {
    id: '6',
    name: 'Minimal Design',
    platform: 'linkedin',
    profession: 'designer',
    style: 'minimal',
    situation: 'job_seeker',
    isPremium: false,
    gradient: 'linear-gradient(135deg, #f5f5f5 0%, #ffffff 100%)'
  },
  {
    id: '7',
    name: 'Bold Designer',
    platform: 'twitter',
    profession: 'designer',
    style: 'bold',
    situation: 'entrepreneur',
    isPremium: true,
    gradient: 'linear-gradient(135deg, #ff0844 0%, #ff6e7f 100%)'
  },

  // Recruteur - LinkedIn
  {
    id: '8',
    name: 'Recruteur Moderne',
    platform: 'linkedin',
    profession: 'recruiter',
    style: 'modern',
    situation: 'executive',
    isPremium: false,
    gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'
  },
  {
    id: '9',
    name: 'Talent Finder',
    platform: 'linkedin',
    profession: 'recruiter',
    style: 'professional',
    situation: 'executive',
    isPremium: false,
    gradient: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)'
  },

  // Product Manager
  {
    id: '10',
    name: 'PM Corporate',
    platform: 'linkedin',
    profession: 'product_manager',
    style: 'corporate',
    situation: 'executive',
    isPremium: false,
    gradient: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)'
  },
  {
    id: '11',
    name: 'Product Mind',
    platform: 'twitter',
    profession: 'product_manager',
    style: 'modern',
    situation: 'job_seeker',
    isPremium: true,
    gradient: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)'
  },

  // Data Scientist
  {
    id: '12',
    name: 'Data Explorer',
    platform: 'linkedin',
    profession: 'data_scientist',
    style: 'modern',
    situation: 'job_seeker',
    isPremium: false,
    gradient: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)'
  },
  {
    id: '13',
    name: 'Analytics Pro',
    platform: 'facebook',
    profession: 'data_scientist',
    style: 'professional',
    situation: 'executive',
    isPremium: true,
    gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
  },

  // Consultant
  {
    id: '14',
    name: 'Consultant Expert',
    platform: 'linkedin',
    profession: 'consultant',
    style: 'professional',
    situation: 'executive',
    isPremium: false,
    gradient: 'linear-gradient(135deg, #2d2d44 0%, #3a3a52 100%)'
  },
  {
    id: '15',
    name: 'Consulting Modern',
    platform: 'twitter',
    profession: 'consultant',
    style: 'modern',
    situation: 'freelancer',
    isPremium: false,
    gradient: 'linear-gradient(135deg, #89f7fe 0%, #66a6ff 100%)'
  },

  // Entrepreneur
  {
    id: '16',
    name: 'Startup Bold',
    platform: 'linkedin',
    profession: 'entrepreneur',
    style: 'bold',
    situation: 'entrepreneur',
    isPremium: false,
    gradient: 'linear-gradient(135deg, #ff0844 0%, #ff6e7f 100%)'
  },
  {
    id: '17',
    name: 'Business Grow',
    platform: 'facebook',
    profession: 'entrepreneur',
    style: 'modern',
    situation: 'entrepreneur',
    isPremium: true,
    gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'
  },
  {
    id: '18',
    name: 'Entrepreneur Minimal',
    platform: 'twitter',
    profession: 'entrepreneur',
    style: 'minimal',
    situation: 'student',
    isPremium: false,
    gradient: 'linear-gradient(135deg, #f5f5f5 0%, #ffffff 100%)'
  },

  // Marketeur
  {
    id: '19',
    name: 'Marketing Genius',
    platform: 'linkedin',
    profession: 'marketer',
    style: 'creative',
    situation: 'job_seeker',
    isPremium: false,
    gradient: 'linear-gradient(135deg, #ff6b6b 0%, #ee5a6f 100%)'
  },
  {
    id: '20',
    name: 'Growth Marketer',
    platform: 'facebook',
    profession: 'marketer',
    style: 'modern',
    situation: 'entrepreneur',
    isPremium: true,
    gradient: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)'
  },

  // Commercial / Salesman
  {
    id: '21',
    name: 'Sales Champion',
    platform: 'linkedin',
    profession: 'salesman',
    style: 'bold',
    situation: 'job_seeker',
    isPremium: false,
    gradient: 'linear-gradient(135deg, #ff0844 0%, #ff6e7f 100%)'
  },
  {
    id: '22',
    name: 'Sales Pro',
    platform: 'twitter',
    profession: 'salesman',
    style: 'professional',
    situation: 'executive',
    isPremium: true,
    gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
  },

  // Manager
  {
    id: '23',
    name: 'Management Expert',
    platform: 'linkedin',
    profession: 'manager',
    style: 'corporate',
    situation: 'executive',
    isPremium: false,
    gradient: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)'
  },
  {
    id: '24',
    name: 'Leader Modern',
    platform: 'facebook',
    profession: 'manager',
    style: 'modern',
    situation: 'executive',
    isPremium: true,
    gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'
  },
  {
    id: '25',
    name: 'Team Leader',
    platform: 'twitter',
    profession: 'manager',
    style: 'professional',
    situation: 'executive',
    isPremium: false,
    gradient: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)'
  },

  // Étudiant
  {
    id: '26',
    name: 'Student Journey',
    platform: 'linkedin',
    profession: 'developer',
    style: 'creative',
    situation: 'student',
    isPremium: false,
    gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
  },
  {
    id: '27',
    name: 'Campus Ready',
    platform: 'facebook',
    profession: 'designer',
    style: 'modern',
    situation: 'student',
    isPremium: false,
    gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'
  },

  // Reconversion
  {
    id: '28',
    name: 'New Career',
    platform: 'linkedin',
    profession: 'developer',
    style: 'professional',
    situation: 'career_change',
    isPremium: true,
    gradient: 'linear-gradient(135deg, #89f7fe 0%, #66a6ff 100%)'
  },
  {
    id: '29',
    name: 'Second Act',
    platform: 'twitter',
    profession: 'marketer',
    style: 'bold',
    situation: 'career_change',
    isPremium: false,
    gradient: 'linear-gradient(135deg, #ff0844 0%, #ff6e7f 100%)'
  },

  // Styles multiples
  {
    id: '30',
    name: 'Corporate Elite',
    platform: 'linkedin',
    profession: 'consultant',
    style: 'corporate',
    situation: 'executive',
    isPremium: true,
    gradient: 'linear-gradient(135deg, #2d2d44 0%, #3a3a52 100%)'
  },
  {
    id: '31',
    name: 'Creative Wave',
    platform: 'facebook',
    profession: 'designer',
    style: 'creative',
    situation: 'freelancer',
    isPremium: true,
    gradient: 'linear-gradient(135deg, #ff6b6b 0%, #ee5a6f 100%)'
  },
  {
    id: '32',
    name: 'Professional Edge',
    platform: 'twitter',
    profession: 'recruiter',
    style: 'professional',
    situation: 'job_seeker',
    isPremium: false,
    gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'
  },
  {
    id: '33',
    name: 'Minimal Elegance',
    platform: 'linkedin',
    profession: 'designer',
    style: 'minimal',
    situation: 'freelancer',
    isPremium: false,
    gradient: 'linear-gradient(135deg, #ffffff 0%, #f5f5f5 100%)'
  },
  {
    id: '34',
    name: 'Bold Statement',
    platform: 'facebook',
    profession: 'entrepreneur',
    style: 'bold',
    situation: 'entrepreneur',
    isPremium: true,
    gradient: 'linear-gradient(135deg, #ff0844 0%, #ff6e7f 100%)'
  },
  {
    id: '35',
    name: 'Modern Tech',
    platform: 'twitter',
    profession: 'developer',
    style: 'modern',
    situation: 'job_seeker',
    isPremium: false,
    gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
  },
  {
    id: '36',
    name: 'Premium Design',
    platform: 'linkedin',
    profession: 'designer',
    style: 'professional',
    situation: 'freelancer',
    isPremium: true,
    gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'
  },
  {
    id: '37',
    name: 'Executive Presence',
    platform: 'facebook',
    profession: 'manager',
    style: 'corporate',
    situation: 'executive',
    isPremium: true,
    gradient: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)'
  },
  {
    id: '38',
    name: 'Growth Strategy',
    platform: 'twitter',
    profession: 'product_manager',
    style: 'modern',
    situation: 'entrepreneur',
    isPremium: false,
    gradient: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)'
  },
  {
    id: '39',
    name: 'Talent Magnet',
    platform: 'linkedin',
    profession: 'recruiter',
    style: 'modern',
    situation: 'job_seeker',
    isPremium: false,
    gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'
  },
  {
    id: '40',
    name: 'Vision Creator',
    platform: 'facebook',
    profession: 'consultant',
    style: 'creative',
    situation: 'freelancer',
    isPremium: true,
    gradient: 'linear-gradient(135deg, #89f7fe 0%, #66a6ff 100%)'
  }
];
