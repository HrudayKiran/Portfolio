import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Mail, Linkedin, Github, MapPin, Coffee, Music, Book, Code } from "lucide-react";

interface ContactInfo {
  email: string;
  location?: string;
  linkedinUrl?: string;
  githubUrl?: string;
}

interface Interest {
  id: string;
  icon: typeof Coffee;
  label: string;
}

interface ContactSectionProps {
  contact: ContactInfo;
  interests?: Interest[];
}

export default function ContactSection({
  contact,
  interests,
}: ContactSectionProps) {
  return (
    <section id="contact" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <h2
          className="text-3xl md:text-4xl font-heading font-semibold mb-4 text-center"
          data-testid="heading-contact"
        >
          Get In Touch
        </h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          I'm always open to new opportunities and collaborations. Feel free to
          reach out!
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Card className="p-8">
            <h3 className="text-xl font-heading font-semibold mb-6">
              Contact Information
            </h3>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary" />
                <a
                  href={`mailto:${contact.email}`}
                  className="hover:text-primary transition-colors"
                  data-testid="link-contact-email"
                >
                  {contact.email}
                </a>
              </div>
              {contact.location && (
                <div className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-primary" />
                  <span data-testid="text-location">{contact.location}</span>
                </div>
              )}
              {contact.linkedinUrl && (
                <div className="flex items-center gap-3">
                  <Linkedin className="w-5 h-5 text-primary" />
                  <a
                    href={contact.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-primary transition-colors"
                    data-testid="link-contact-linkedin"
                  >
                    LinkedIn Profile
                  </a>
                </div>
              )}
              {contact.githubUrl && (
                <div className="flex items-center gap-3">
                  <Github className="w-5 h-5 text-primary" />
                  <a
                    href={contact.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-primary transition-colors"
                    data-testid="link-contact-github"
                  >
                    GitHub Profile
                  </a>
                </div>
              )}
            </div>

            <div className="mt-8">
              <Button
                size="lg"
                className="w-full"
                asChild
                data-testid="button-send-email"
              >
                <a href={`mailto:${contact.email}`}>
                  <Mail className="w-4 h-4 mr-2" />
                  Send Me an Email
                </a>
              </Button>
            </div>
          </Card>

          {interests && interests.length > 0 && (
            <Card className="p-8">
              <h3 className="text-xl font-heading font-semibold mb-6">
                Interests & Hobbies
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {interests.map((interest) => {
                  const Icon = interest.icon;
                  return (
                    <div
                      key={interest.id}
                      className="flex flex-col items-center text-center p-4 rounded-md hover-elevate"
                      data-testid={`card-interest-${interest.id}`}
                    >
                      <div className="w-12 h-12 rounded-md bg-primary/10 flex items-center justify-center mb-2">
                        <Icon className="w-6 h-6 text-primary" />
                      </div>
                      <span
                        className="text-sm font-medium"
                        data-testid={`text-interest-${interest.id}`}
                      >
                        {interest.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </Card>
          )}
        </div>
      </div>
    </section>
  );
}
