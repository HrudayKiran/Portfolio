import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { GraduationCap, Award } from "lucide-react";

interface Education {
  id: string;
  degree: string;
  institution: string;
  dates: string;
  location?: string;
  description?: string;
  coursework?: string[];
}

interface Certification {
  id: string;
  name: string;
  issuer: string;
  date: string;
}

interface EducationSectionProps {
  education: Education[];
  certifications?: Certification[];
}

export default function EducationSection({
  education,
  certifications,
}: EducationSectionProps) {
  return (
    <section id="education" className="py-20 px-6 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <h2
          className="text-3xl md:text-4xl font-heading font-semibold mb-12 text-center"
          data-testid="heading-education"
        >
          Education & Certifications
        </h2>

        <div className="space-y-8">
          {education.map((edu) => (
            <Card
              key={edu.id}
              className="p-6 md:p-8 hover-elevate"
              data-testid={`card-education-${edu.id}`}
            >
              <div className="flex flex-col md:flex-row gap-6">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-md bg-primary/10 flex items-center justify-center">
                    <GraduationCap className="w-6 h-6 text-primary" />
                  </div>
                </div>

                <div className="flex-1 space-y-3">
                  <div>
                    <h3
                      className="text-xl md:text-2xl font-heading font-semibold"
                      data-testid={`text-degree-${edu.id}`}
                    >
                      {edu.degree}
                    </h3>
                    <p
                      className="text-lg text-primary font-medium"
                      data-testid={`text-institution-${edu.id}`}
                    >
                      {edu.institution}
                    </p>
                    <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground mt-1">
                      <span data-testid={`text-edu-dates-${edu.id}`}>
                        {edu.dates}
                      </span>
                      {edu.location && (
                        <>
                          <span>•</span>
                          <span data-testid={`text-edu-location-${edu.id}`}>
                            {edu.location}
                          </span>
                        </>
                      )}
                    </div>
                  </div>

                  {edu.description && (
                    <p
                      className="text-muted-foreground"
                      data-testid={`text-edu-description-${edu.id}`}
                    >
                      {edu.description}
                    </p>
                  )}

                  {edu.coursework && edu.coursework.length > 0 && (
                    <div>
                      <p className="text-sm font-medium mb-2">
                        Relevant Coursework:
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {edu.coursework.map((course, index) => (
                          <Badge
                            key={index}
                            variant="secondary"
                            data-testid={`badge-course-${edu.id}-${index}`}
                          >
                            {course}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </Card>
          ))}

          {certifications && certifications.length > 0 && (
            <div className="mt-12">
              <h3 className="text-2xl font-heading font-semibold mb-6">
                Certifications
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {certifications.map((cert) => (
                  <Card
                    key={cert.id}
                    className="p-6 hover-elevate"
                    data-testid={`card-certification-${cert.id}`}
                  >
                    <div className="flex gap-4">
                      <div className="flex-shrink-0">
                        <div className="w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center">
                          <Award className="w-5 h-5 text-primary" />
                        </div>
                      </div>
                      <div className="flex-1">
                        <h4
                          className="font-semibold"
                          data-testid={`text-cert-name-${cert.id}`}
                        >
                          {cert.name}
                        </h4>
                        <p
                          className="text-sm text-muted-foreground"
                          data-testid={`text-cert-issuer-${cert.id}`}
                        >
                          {cert.issuer}
                        </p>
                        <p
                          className="text-sm text-muted-foreground"
                          data-testid={`text-cert-date-${cert.id}`}
                        >
                          {cert.date}
                        </p>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
