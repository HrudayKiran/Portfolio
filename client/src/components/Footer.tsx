import { Linkedin, Github, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

interface FooterProps {
  name: string;
  email?: string;
  linkedinUrl?: string;
  githubUrl?: string;
}

export default function Footer({
  name,
  email,
  linkedinUrl,
  githubUrl,
}: FooterProps) {
  const currentYear = new Date().getFullYear();

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="border-t py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <p className="font-heading font-semibold text-lg" data-testid="text-footer-name">
              {name}
            </p>
            <p className="text-sm text-muted-foreground" data-testid="text-footer-copyright">
              © {currentYear} All rights reserved
            </p>
          </div>

          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => scrollToSection("about")}
              data-testid="link-footer-about"
            >
              About
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => scrollToSection("experience")}
              data-testid="link-footer-experience"
            >
              Experience
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => scrollToSection("projects")}
              data-testid="link-footer-projects"
            >
              Projects
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => scrollToSection("contact")}
              data-testid="link-footer-contact"
            >
              Contact
            </Button>
          </div>

          <div className="flex items-center gap-2">
            {linkedinUrl && (
              <Button
                variant="ghost"
                size="icon"
                asChild
                data-testid="link-footer-linkedin"
              >
                <a href={linkedinUrl} target="_blank" rel="noopener noreferrer">
                  <Linkedin className="w-5 h-5" />
                </a>
              </Button>
            )}
            {githubUrl && (
              <Button
                variant="ghost"
                size="icon"
                asChild
                data-testid="link-footer-github"
              >
                <a href={githubUrl} target="_blank" rel="noopener noreferrer">
                  <Github className="w-5 h-5" />
                </a>
              </Button>
            )}
            {email && (
              <Button
                variant="ghost"
                size="icon"
                asChild
                data-testid="link-footer-email"
              >
                <a href={`mailto:${email}`}>
                  <Mail className="w-5 h-5" />
                </a>
              </Button>
            )}
          </div>
        </div>

        <div className="mt-8 pt-8 border-t text-center">
          <p className="text-sm text-muted-foreground" data-testid="text-footer-tech">
            Built with React, TypeScript, and Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}
