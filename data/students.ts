export interface Student {
  id: string;
  name: string;
  department: string;
  studentId: string;
  bio: string;
  skills: string[];
  avatar: string;
}

export const students: Student[] = [
  {
    id: "1",
    name: "Thonmoy Banik",
    department: "Computer Science",
    studentId: "20-42701-1",
    bio: "Computer Science student interested in software development and mobile applications.",
    skills: ["React Native", "JavaScript", "Python", "Git"],
    avatar: "https://i.pravatar.cc/150?img=12",
  },
  {
    id: "2",
    name: "Rakib Rahman",
    department: "Computer Science",
    studentId: "22-67890-2",
    bio: "Interested in AI and full-stack web development.",
    skills: ["Python", "Machine Learning", "React", "Django"],
    avatar: "https://i.pravatar.cc/150?img=11",
  },
  {
    id: "3",
    name: "Nafisa Ahmed",
    department: "Software Engineering",
    studentId: "21-54321-3",
    bio: "Software Engineering student interested in mobile and frontend development.",
    skills: ["TypeScript", "React Native", "Figma", "Git"],
    avatar: "https://i.pravatar.cc/150?img=47",
  },
  {
    id: "4",
    name: "Fahim Hasan",
    department: "Software Engineering",
    studentId: "23-45678-4",
    bio: "Interested in backend systems and cloud technologies.",
    skills: ["Node.js", "Express", "MongoDB", "Docker"],
    avatar: "https://i.pravatar.cc/150?img=13",
  },
];