export type Platform = 'linkedin' | 'facebook' | 'twitter';

export type Profession = 
  | 'developer'
  | 'recruiter'
  | 'marketer'
  | 'designer'
  | 'product_manager'
  | 'data_scientist'
  | 'consultant'
  | 'entrepreneur'
  | 'salesman'
  | 'manager';

export type Style = 
  | 'minimal'
  | 'professional'
  | 'creative'
  | 'modern'
  | 'corporate'
  | 'bold';

export type Situation = 
  | 'job_seeker'
  | 'freelancer'
  | 'student'
  | 'entrepreneur'
  | 'career_change'
  | 'executive';

export interface Template {
  id?: string;
  name: string;
  platform: Platform;
  profession: Profession;
  style: Style;
  situation: Situation;
  isPremium: boolean;
  gradient: string;
}

export interface EditorSettings {
  platform: Platform;
  headline: string;
  tagline: string;
  textColor: string;
  accentColor: string;
  backgroundColor: string;
  gradientFrom: string;
  gradientTo: string;
  backgroundType: 'solid' | 'gradient' | 'image';
  backgroundImage: string;
  layout: 'left' | 'center' | 'right';
  showAccent: boolean;
  fontSize: 'small' | 'medium' | 'large';
  taglineSize?: number;
  imageScale?: number;
  imageOffsetX?: number;
  imageOffsetY?: number;
}
