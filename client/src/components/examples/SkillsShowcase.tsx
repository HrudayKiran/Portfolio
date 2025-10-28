import SkillsShowcase from "../SkillsShowcase";
import {
  Code,
  Database,
  GitBranch,
  Layers,
  Smartphone,
  Users,
} from "lucide-react";

export default function SkillsShowcaseExample() {
  const categories = [
    {
      id: "frontend",
      title: "Frontend Development",
      icon: Code,
      skills: ["React", "TypeScript", "JavaScript", "HTML/CSS", "Tailwind CSS"],
    },
    {
      id: "backend",
      title: "Backend Development",
      icon: Database,
      skills: ["Node.js", "Express", "Python", "REST APIs", "PostgreSQL"],
    },
    {
      id: "tools",
      title: "Tools & Frameworks",
      icon: GitBranch,
      skills: ["Git", "Docker", "Jest", "Webpack", "Vite"],
    },
    {
      id: "concepts",
      title: "Core Concepts",
      icon: Layers,
      skills: ["Data Structures", "Algorithms", "OOP", "Agile", "CI/CD"],
    },
    {
      id: "design",
      title: "Design & UX",
      icon: Smartphone,
      skills: ["Responsive Design", "Figma", "Accessibility", "UI/UX Principles"],
    },
    {
      id: "soft",
      title: "Professional Skills",
      icon: Users,
      skills: ["Team Collaboration", "Problem Solving", "Communication", "Mentoring"],
    },
  ];

  return <SkillsShowcase categories={categories} />;
}
