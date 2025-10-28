import EducationSection from "../EducationSection";

export default function EducationSectionExample() {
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

  return <EducationSection education={education} certifications={certifications} />;
}
