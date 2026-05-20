import { Project, Education, Skill, Certification, Achievement } from './types';

export const PERSONAL_INFO = {
  name: "Vinayak Swain",
  role: "Java Backend Developer",
  subtitle: "Java | Spring Boot | MySQL | DSA",
  about: "I am a passionate Java Backend Developer and a CSE (AI & ML) student at Acropolis Institute of Technology and Research, Indore. I specialize in building robust backend systems using Spring Boot and Java, with a strong foundation in Data Structures and Algorithms. I love solving complex problems and building scalable applications.",
  email: "vinayakswain49@gmail.com",
  location: "Indore, India",
  github: "https://github.com/vinayak-swain",
  linkedin: "https://www.linkedin.com/in/vinayak-swain-b61070332/",
  profileImage: "/assets/profile.png",
};

export const PROJECTS: Project[] = [
  {
    title: "Distributed Version Control System",
    description: "A system designed to manage changes to source code over time, allowing multiple developers to collaborate on the same project efficiently.",
    tags: ["Java", "Networking", "File Systems", "Concurrency"],
    link:"https://github.com/vinayak-swain/studio"
  },
  {
    title: "Journal Application",
    description: "Developed a journal management application using Spring Boot and REST APIs. Implemented user authentication and CRUD operations for creating, updating, viewing, and deleting journal entries. Integrated database connectivity for secure data storage and retrieval. Used backend architecture principles for scalable and organized application flow.",
    tags: ["Spring Boot", "REST API", "Database", "Authentication"],
    link:"https://github.com/vinayak-swain/journalApp"
  },
  {
    title: "2FA Optimizer",
    description: "Built a two-factor authentication optimization system to improve security and user verification. Designed authentication workflows to enhance login efficiency and reduce verification delays. Focused on improving user experience while maintaining secure access control mechanisms. Implemented logic for secure OTP generation and validation.",
    tags: ["Security", "Authentication", "OTP", "Backend"],
    link:"https://github.com/vinayak-swain/2fas-android"
  },
  {
    title: "Student Management System",
    description: "A comprehensive web application for managing student records, courses, and administrative tasks, built with Java and modern web technologies.",
    tags: ["Java", "Spring Boot", "JDBC", "MySQL", "Thymeleaf"],
  }
];

export const EDUCATION: Education[] = [
  {
    degree: "B.Tech in Computer Science & Engineering (AI & ML)",
    institution: "Acropolis Institute of Technology and Research, Indore",
    duration: "2023 - 2027",
  },
  {
    degree: "Higher Secondary (Class XII)",
    institution: "Kendriya Vidyalaya Chirmiri (CBSE)",
    duration: "2021 - 2022",
  }
];

export const SKILLS: Skill[] = [
  { name: "Java", level: 90 },
  { name: "Spring Boot", level: 85 },
  { name: "JDBC", level: 80 },
  { name: "Data Structures & Algorithms", level: 70 },
  { name: "OOPs", level: 90 },
  { name: "JavaScript", level: 50 },
  { name: "C", level: 80 },
  { name: "MySQL", level: 85 },
  { name: "MongoDB", level: 75 },
];

export const CERTIFICATIONS: Certification[] = [
  {
    name: "CS205: Building with Artificial Intelligence",
    issuer: "Saylor Academy",
    date: "Certified",
    link:"https://drive.google.com/file/d/1lqtN2TVTiEsl5D2XZA11Pp_ZPeX0xyvd/view?usp=drive_link"
  },
  {
    name: "SQL (Basic)",
    issuer: "HackerRank",
    date: "Certified",
    link:"https://drive.google.com/file/d/1VExkWv6-lmXdruQ9YgM-b9DNRB-Fhcp5/view?usp=drive_link"
  },
  {
    name: "Programming In Java",
    issuer: "NPTEL",
    date: "Certified",
    link:"https://drive.google.com/file/d/1P9CrHPiXxGjsf_NzwRm8XMbg6PXrNnaG/view?usp=drive_link"
  },
  {
    name: "AWS Application Migration Service",
    issuer: "AWS",
    date: "Certified",
    link:"https://drive.google.com/file/d/1vwgof2V4oAZY_zpbSD41QKggl6sble6K/view?usp=drive_link"
  },
  {
    name: "MongoDB Java Developer Path",
    issuer: "MongoDB",
    date: "Certified",
    link:"https://drive.google.com/file/d/18j-fW-r3xCezdAb2bEdX-yJ4Kyy9-JH1/view?usp=drive_link"
  },
  {
    name: "Generative AI",
    issuer: "Microsoft & LinkedIn Learning",
    date: "Certified",
    link:"https://drive.google.com/file/d/1qmV1mUXSfJQQfAdKbc1A2aUAfA89LZa1/view?usp=drive_link"
  },
  {
    name: "Fundamentals of Object Oriented Programming",
    issuer: "NPTEL",
    date: "Certified",
    link:"https://drive.google.com/file/d/1AclWXamrcrah0m8KD8egqwhLnlQP7O6x/view?usp=drive_link"
  },
  {
    name: "ICI3 Research Paper",
    issuer: "ICI3",
    date: "Published",
    link:"https://drive.google.com/file/d/1_IQjw2RayawY-m1KKxvHxAyRyNp8Huiz/view?usp=drive_link"
  }
];

export const ACHIEVEMENTS: Achievement[] = [];
