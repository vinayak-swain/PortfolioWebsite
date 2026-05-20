export interface Project {
  title: string;
  description: string;
  tags: string[];
  link?: string;
  image?: string;
}

export interface Education {
  degree: string;
  institution: string;
  duration: string;
  score?: string;
}

export interface Skill {
  name: string;
  level: number; // 0-100
}

export interface Certification {
  name: string;
  issuer: string;
  date: string;
  link?: string;
}

export interface Achievement {
  title: string;
  description: string;
}
