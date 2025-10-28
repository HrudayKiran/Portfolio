import ProjectsPortfolio from "../ProjectsPortfolio";
import dashboardImage from "@assets/generated_images/Financial_dashboard_project_mockup_ee63062f.png";
import ecommerceImage from "@assets/generated_images/E-commerce_platform_project_screenshot_20a31395.png";
import taskImage from "@assets/generated_images/Task_management_app_mockup_7a2102ec.png";
import chatImage from "@assets/generated_images/Chat_application_interface_mockup_1ec9206f.png";

export default function ProjectsPortfolioExample() {
  const projects = [
    {
      id: "financial-dashboard",
      title: "Financial Analytics Dashboard",
      description:
        "Interactive dashboard for visualizing financial data with real-time updates, charts, and portfolio tracking capabilities.",
      image: dashboardImage,
      technologies: ["React", "TypeScript", "D3.js", "Node.js", "PostgreSQL"],
      liveUrl: "#",
      githubUrl: "#",
    },
    {
      id: "ecommerce",
      title: "E-Commerce Platform",
      description:
        "Full-featured online shopping platform with product catalog, cart management, and secure checkout process.",
      image: ecommerceImage,
      technologies: ["React", "Redux", "Express", "Stripe", "MongoDB"],
      liveUrl: "#",
      githubUrl: "#",
    },
    {
      id: "task-manager",
      title: "Project Management Tool",
      description:
        "Collaborative task management application with kanban boards, team collaboration, and project tracking features.",
      image: taskImage,
      technologies: ["React", "TypeScript", "Tailwind CSS", "Firebase"],
      liveUrl: "#",
      githubUrl: "#",
    },
    {
      id: "chat-app",
      title: "Real-Time Chat Application",
      description:
        "Modern messaging platform with real-time communication, file sharing, and group chat functionality.",
      image: chatImage,
      technologies: ["React", "Socket.io", "Node.js", "Express", "Redis"],
      liveUrl: "#",
      githubUrl: "#",
    },
  ];

  return <ProjectsPortfolio projects={projects} />;
}
