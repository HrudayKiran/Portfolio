import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Briefcase } from "lucide-react";

interface Experience {
  id: string;
  role: string;
  company: string;
  dates: string;
  location?: string;
  description: string[];
  featured?: boolean;
}

interface ExperienceTimelineProps {
  experiences: Experience[];
}

export default function ExperienceTimeline({
  experiences,
}: ExperienceTimelineProps) {
  return (
    <section id="experience" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <h2
          className="text-3xl md:text-4xl font-heading font-semibold mb-12 text-center"
          data-testid="heading-experience"
        >
          Experience
        </h2>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <Card
              key={exp.id}
              className={`p-6 md:p-8 hover-elevate transition-all duration-300 ${
                exp.featured ? "border-primary" : ""
              }`}
              data-testid={`card-experience-${exp.id}`}
            >
              <div className="flex flex-col md:flex-row gap-6">
                <div className="flex-shrink-0">
                  <div
                    className={`w-12 h-12 rounded-md flex items-center justify-center ${
                      exp.featured
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted"
                    }`}
                  >
                    <Briefcase className="w-6 h-6" />
                  </div>
                </div>

                <div className="flex-1 space-y-4">
                  <div className="space-y-2">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 flex-wrap">
                      <h3
                        className="text-xl md:text-2xl font-heading font-semibold"
                        data-testid={`text-role-${exp.id}`}
                      >
                        {exp.role}
                      </h3>
                      {exp.featured && (
                        <Badge variant="default" data-testid={`badge-featured-${exp.id}`}>
                          Current Position
                        </Badge>
                      )}
                    </div>
                    <p
                      className="text-lg text-primary font-medium"
                      data-testid={`text-company-${exp.id}`}
                    >
                      {exp.company}
                    </p>
                    <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                      <span data-testid={`text-dates-${exp.id}`}>
                        {exp.dates}
                      </span>
                      {exp.location && (
                        <>
                          <span>•</span>
                          <span data-testid={`text-location-${exp.id}`}>
                            {exp.location}
                          </span>
                        </>
                      )}
                    </div>
                  </div>

                  <ul className="space-y-2">
                    {exp.description.map((item, i) => (
                      <li
                        key={i}
                        className="flex gap-3 text-muted-foreground"
                        data-testid={`text-description-${exp.id}-${i}`}
                      >
                        <span className="text-primary mt-1.5 flex-shrink-0">
                          •
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
