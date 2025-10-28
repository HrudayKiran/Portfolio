import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import ExperienceTimeline from "@/components/ExperienceTimeline";
import SkillsShowcase from "@/components/SkillsShowcase";
import ProjectsPortfolio from "@/components/ProjectsPortfolio";
import EducationSection from "@/components/EducationSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import {
  Code,
  Database,
  GitBranch,
  Layers,
  Smartphone,
  Users,
  Coffee,
  Music,
  Book,
  Code as CodeIcon,
} from "lucide-react";
import headshotImage from "@assets/generated_images/Professional_developer_headshot_photo_22282020.png";
import dashboardImage from "@assets/generated_images/Financial_dashboard_project_mockup_ee63062f.png";
import ecommerceImage from "@assets/generated_images/E-commerce_platform_project_screenshot_20a31395.png";
import taskImage from "@assets/generated_images/Task_management_app_mockup_7a2102ec.png";
import chatImage from "@assets/generated_images/Chat_application_interface_mockup_1ec9206f.png";

export default function Home() {
  const handleDownloadResume = () => {
    console.log("Download resume clicked");
    alert("Resume download functionality - replace with your actual resume file");
  };

  const scrollToProjects = () => {
    const element = document.getElementById("projects");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Portfolio data
  const portfolioData = {
    name: "Alex Johnson",
    title: "Apprentice",
    company: "Fidelity Investments",
    dates: "Feb 10, 2025 - Feb 9, 2026",
    tagline:
      "Passionate software developer focused on building scalable financial technology solutions. Currently gaining hands-on experience in full-stack development and agile methodologies at one of the world's leading financial services companies.",
    email: "alex.johnson@example.com",
    location: "Boston, MA",
    linkedinUrl: "https://linkedin.com/in/yourprofile",
    githubUrl: "https://github.com/yourprofile",
  };

  const experiences = [
    {
      id: "fidelity",
      role: "Apprentice",
      company: "Fidelity Investments",
      dates: "Feb 10, 2025 - Feb 9, 2026",
      location: "Boston, MA",
      featured: true,
      description: [
        "Developing full-stack applications using React, Node.js, and TypeScript to support financial planning tools used by millions of customers",
        "Collaborating with senior engineers on agile teams to deliver high-quality, production-ready code following industry best practices and security standards",
        "Participating in code reviews, pair programming sessions, and contributing to system architecture discussions for new features",
        "Working with REST APIs, microservices, and PostgreSQL databases to build scalable backend services for financial data processing",
      ],
    },
    {
      id: "internship",
      role: "Software Engineering Intern",
      company: "Tech Solutions Inc.",
      dates: "Jun 2024 - Aug 2024",
      location: "Remote",
      description: [
        "Built responsive web applications using React and Material-UI, improving user engagement by 25% through enhanced UI/UX design",
        "Implemented comprehensive automated testing suite with Jest and React Testing Library, achieving 90% code coverage",
        "Collaborated closely with design team to implement pixel-perfect UI components and ensure consistent brand experience",
        "Optimized application performance by reducing initial load time by 40% through code splitting and lazy loading",
      ],
    },
    {
      id: "teaching",
      role: "Programming Tutor",
      company: "University Computer Science Department",
      dates: "Sep 2023 - May 2024",
      description: [
        "Mentored 30+ students in Python, Java, and data structures courses, helping improve average class grades by 15%",
        "Conducted weekly office hours and debugging sessions to help students understand complex programming concepts",
        "Developed supplementary learning materials, coding exercises, and video tutorials used by over 100 students",
      ],
    },
  ];

  const skillCategories = [
    {
      id: "frontend",
      title: "Frontend Development",
      icon: Code,
      skills: [
        "React",
        "TypeScript",
        "JavaScript",
        "HTML/CSS",
        "Tailwind CSS",
        "Redux",
      ],
    },
    {
      id: "backend",
      title: "Backend Development",
      icon: Database,
      skills: [
        "Node.js",
        "Express",
        "Python",
        "REST APIs",
        "PostgreSQL",
        "MongoDB",
      ],
    },
    {
      id: "tools",
      title: "Tools & Frameworks",
      icon: GitBranch,
      skills: ["Git", "Docker", "Jest", "Webpack", "Vite", "CI/CD"],
    },
    {
      id: "concepts",
      title: "Core Concepts",
      icon: Layers,
      skills: [
        "Data Structures",
        "Algorithms",
        "OOP",
        "Agile",
        "System Design",
        "Testing",
      ],
    },
    {
      id: "design",
      title: "Design & UX",
      icon: Smartphone,
      skills: [
        "Responsive Design",
        "Figma",
        "Accessibility",
        "UI/UX Principles",
        "Material-UI",
      ],
    },
    {
      id: "soft",
      title: "Professional Skills",
      icon: Users,
      skills: [
        "Team Collaboration",
        "Problem Solving",
        "Communication",
        "Mentoring",
        "Code Review",
      ],
    },
  ];

  const projects = [
    {
      id: "financial-dashboard",
      title: "Financial Analytics Dashboard",
      description:
        "Interactive dashboard for visualizing financial data with real-time updates, advanced charts, and comprehensive portfolio tracking capabilities. Features include data visualization, trend analysis, and customizable reporting.",
      image: dashboardImage,
      technologies: [
        "React",
        "TypeScript",
        "D3.js",
        "Node.js",
        "PostgreSQL",
        "Chart.js",
      ],
      liveUrl: "https://example.com",
      githubUrl: "https://github.com",
    },
    {
      id: "ecommerce",
      title: "E-Commerce Platform",
      description:
        "Full-featured online shopping platform with dynamic product catalog, advanced cart management, secure payment integration, and order tracking. Implemented with modern web technologies for optimal performance.",
      image: ecommerceImage,
      technologies: [
        "React",
        "Redux",
        "Express",
        "Stripe",
        "MongoDB",
        "JWT",
      ],
      liveUrl: "https://example.com",
      githubUrl: "https://github.com",
    },
    {
      id: "task-manager",
      title: "Project Management Tool",
      description:
        "Collaborative task management application featuring kanban boards, team collaboration tools, real-time updates, and comprehensive project tracking. Built for seamless team productivity.",
      image: taskImage,
      technologies: [
        "React",
        "TypeScript",
        "Tailwind CSS",
        "Firebase",
        "Drag & Drop",
      ],
      liveUrl: "https://example.com",
      githubUrl: "https://github.com",
    },
    {
      id: "chat-app",
      title: "Real-Time Chat Application",
      description:
        "Modern messaging platform with real-time communication powered by WebSockets, file sharing capabilities, group chat functionality, and user presence indicators. Designed for seamless communication.",
      image: chatImage,
      technologies: [
        "React",
        "Socket.io",
        "Node.js",
        "Express",
        "Redis",
        "WebRTC",
      ],
      liveUrl: "https://example.com",
      githubUrl: "https://github.com",
    },
  ];

  const education = [
    {
      id: "university",
      degree: "Bachelor of Science in Computer Science",
      institution: "University of Technology",
      dates: "Sep 2021 - May 2025",
      location: "Boston, MA",
      description: "GPA: 3.8/4.0 - Dean's List all semesters",
      coursework: [
        "Data Structures & Algorithms",
        "Software Engineering",
        "Database Systems",
        "Web Development",
        "Computer Networks",
        "Operating Systems",
        "Machine Learning",
        "Cloud Computing",
      ],
    },
  ];

  const certifications = [
    {
      id: "aws",
      name: "AWS Certified Developer - Associate",
      issuer: "Amazon Web Services",
      date: "Jan 2025",
    },
    {
      id: "react",
      name: "React Developer Certification",
      issuer: "Meta",
      date: "Dec 2024",
    },
  ];

  const interests = [
    { id: "coding", icon: CodeIcon, label: "Open Source" },
    { id: "coffee", icon: Coffee, label: "Coffee Brewing" },
    { id: "reading", icon: Book, label: "Reading" },
    { id: "music", icon: Music, label: "Music Production" },
  ];

  return (
    <div className="min-h-screen">
      <Navigation onDownloadResume={handleDownloadResume} />

      <main>
        <HeroSection
          name={portfolioData.name}
          title={portfolioData.title}
          company={portfolioData.company}
          dates={portfolioData.dates}
          tagline={portfolioData.tagline}
          avatarUrl={headshotImage}
          email={portfolioData.email}
          linkedinUrl={portfolioData.linkedinUrl}
          githubUrl={portfolioData.githubUrl}
          onViewWork={scrollToProjects}
          onDownloadResume={handleDownloadResume}
        />

        <section id="about">
          <ExperienceTimeline experiences={experiences} />
        </section>

        <SkillsShowcase categories={skillCategories} />

        <ProjectsPortfolio projects={projects} />

        <EducationSection
          education={education}
          certifications={certifications}
        />

        <ContactSection
          contact={{
            email: portfolioData.email,
            location: portfolioData.location,
            linkedinUrl: portfolioData.linkedinUrl,
            githubUrl: portfolioData.githubUrl,
          }}
          interests={interests}
        />
      </main>

      <Footer
        name={portfolioData.name}
        email={portfolioData.email}
        linkedinUrl={portfolioData.linkedinUrl}
        githubUrl={portfolioData.githubUrl}
      />
    </div>
  );
}
