import HeroSection from "../HeroSection";
import headshotImage from "@assets/generated_images/Professional_developer_headshot_photo_22282020.png";

export default function HeroSectionExample() {
  return (
    <HeroSection
      name="Alex Johnson"
      title="Apprentice"
      company="Fidelity Investments"
      dates="Feb 10, 2025 - Feb 9, 2026"
      tagline="Passionate software developer focused on building scalable financial technology solutions. Currently gaining hands-on experience in full-stack development and agile methodologies."
      avatarUrl={headshotImage}
      email="alex.johnson@example.com"
      linkedinUrl="https://linkedin.com"
      githubUrl="https://github.com"
      onViewWork={() => console.log("View work clicked")}
      onDownloadResume={() => console.log("Download resume clicked")}
    />
  );
}
