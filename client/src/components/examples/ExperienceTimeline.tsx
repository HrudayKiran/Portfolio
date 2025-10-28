import ExperienceTimeline from "../ExperienceTimeline";

export default function ExperienceTimelineExample() {
  const experiences = [
    {
      id: "fidelity",
      role: "Apprentice",
      company: "Fidelity Investments",
      dates: "Feb 10, 2025 - Feb 9, 2026",
      location: "Boston, MA",
      featured: true,
      description: [
        "Developing full-stack applications using React, Node.js, and TypeScript to support financial planning tools",
        "Collaborating with senior engineers on agile teams to deliver high-quality code following industry best practices",
        "Participating in code reviews and contributing to system architecture discussions",
        "Working with REST APIs and database systems to build scalable backend services",
      ],
    },
    {
      id: "internship",
      role: "Software Engineering Intern",
      company: "Tech Solutions Inc.",
      dates: "Jun 2024 - Aug 2024",
      location: "Remote",
      description: [
        "Built responsive web applications using React and Material-UI, improving user engagement by 25%",
        "Implemented automated testing suite with Jest and React Testing Library",
        "Collaborated with design team to implement pixel-perfect UI components",
      ],
    },
    {
      id: "teaching",
      role: "Programming Tutor",
      company: "University Computer Science Department",
      dates: "Sep 2023 - May 2024",
      description: [
        "Mentored students in Python, Java, and data structures courses",
        "Conducted weekly office hours and helped debug complex programming assignments",
        "Developed supplementary learning materials and coding exercises",
      ],
    },
  ];

  return <ExperienceTimeline experiences={experiences} />;
}
