import { Button } from "@/components/ui/button";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Linkedin, Github, Mail, ArrowDown } from "lucide-react";

interface HeroSectionProps {
  name: string;
  title: string;
  company: string;
  dates: string;
  tagline: string;
  avatarUrl: string;
  email?: string;
  linkedinUrl?: string;
  githubUrl?: string;
  onViewWork?: () => void;
  onDownloadResume?: () => void;
}

export default function HeroSection({
  name,
  title,
  company,
  dates,
  tagline,
  avatarUrl,
  email,
  linkedinUrl,
  githubUrl,
  onViewWork,
  onDownloadResume,
}: HeroSectionProps) {
  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center px-6 py-20"
    >
      <div className="max-w-6xl w-full">
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1 space-y-6 text-center md:text-left">
            <div className="space-y-2">
              <h1
                className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold"
                data-testid="text-hero-name"
              >
                {name}
              </h1>
              <p
                className="text-xl md:text-2xl text-primary font-semibold"
                data-testid="text-hero-title"
              >
                {title} at {company}
              </p>
              <p
                className="text-muted-foreground"
                data-testid="text-hero-dates"
              >
                {dates}
              </p>
            </div>

            <p
              className="text-lg md:text-xl text-muted-foreground max-w-2xl"
              data-testid="text-hero-tagline"
            >
              {tagline}
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center md:justify-start">
              <Button
                size="lg"
                onClick={onViewWork}
                data-testid="button-view-work"
              >
                View My Work
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={onDownloadResume}
                data-testid="button-hero-resume"
              >
                <ArrowDown className="w-4 h-4 mr-2" />
                Download Resume
              </Button>
            </div>

            <div className="flex items-center gap-3 justify-center md:justify-start">
              {linkedinUrl && (
                <Button
                  variant="outline"
                  size="icon"
                  asChild
                  data-testid="link-linkedin"
                >
                  <a
                    href={linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Linkedin className="w-5 h-5" />
                  </a>
                </Button>
              )}
              {githubUrl && (
                <Button
                  variant="outline"
                  size="icon"
                  asChild
                  data-testid="link-github"
                >
                  <a href={githubUrl} target="_blank" rel="noopener noreferrer">
                    <Github className="w-5 h-5" />
                  </a>
                </Button>
              )}
              {email && (
                <Button
                  variant="outline"
                  size="icon"
                  asChild
                  data-testid="link-email"
                >
                  <a href={`mailto:${email}`}>
                    <Mail className="w-5 h-5" />
                  </a>
                </Button>
              )}
            </div>
          </div>

          <div className="flex-shrink-0">
            <Avatar className="w-48 h-48 md:w-64 md:h-64 border-4 border-primary shadow-lg">
              <AvatarImage src={avatarUrl} alt={name} />
              <AvatarFallback className="text-4xl">
                {name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </AvatarFallback>
            </Avatar>
          </div>
        </div>

        <div className="flex justify-center mt-16">
          <div className="animate-bounce">
            <ArrowDown className="w-6 h-6 text-muted-foreground" />
          </div>
        </div>
      </div>
    </section>
  );
}
