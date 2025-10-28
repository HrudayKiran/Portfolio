import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Code,
  Database,
  GitBranch,
  Layers,
  Smartphone,
  Users,
} from "lucide-react";

interface SkillCategory {
  id: string;
  title: string;
  icon: typeof Code;
  skills: string[];
}

interface SkillsShowcaseProps {
  categories: SkillCategory[];
}

export default function SkillsShowcase({ categories }: SkillsShowcaseProps) {
  return (
    <section id="skills" className="py-20 px-6 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <h2
          className="text-3xl md:text-4xl font-heading font-semibold mb-12 text-center"
          data-testid="heading-skills"
        >
          Skills & Expertise
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <Card
                key={category.id}
                className="p-6 hover-elevate"
                data-testid={`card-skill-category-${category.id}`}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <h3
                    className="text-lg font-heading font-semibold"
                    data-testid={`text-category-${category.id}`}
                  >
                    {category.title}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, index) => (
                    <Badge
                      key={index}
                      variant="secondary"
                      data-testid={`badge-skill-${category.id}-${index}`}
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
