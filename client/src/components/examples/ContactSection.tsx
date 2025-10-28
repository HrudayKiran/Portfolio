import ContactSection from "../ContactSection";
import { Coffee, Music, Book, Code } from "lucide-react";

export default function ContactSectionExample() {
  const contact = {
    email: "alex.johnson@example.com",
    location: "Boston, MA",
    linkedinUrl: "https://linkedin.com",
    githubUrl: "https://github.com",
  };

  const interests = [
    { id: "coding", icon: Code, label: "Open Source" },
    { id: "coffee", icon: Coffee, label: "Coffee Brewing" },
    { id: "reading", icon: Book, label: "Reading" },
    { id: "music", icon: Music, label: "Music Production" },
  ];

  return <ContactSection contact={contact} interests={interests} />;
}
