import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import type { ProjectRow } from "@/types/database";
import { ExternalLink, Github } from "lucide-react";

export interface ProjectCardProps {
  project: ProjectRow;
}

export const ProjectCard = ({ project }: ProjectCardProps) => {
  return (
    <Card className="flex flex-col h-full bg-card border-border hover:border-primary/40 transition-colors duration-300 group overflow-hidden">
      {project.image_url && (
        <div className="overflow-hidden aspect-video">
          <img
            src={project.image_url}
            alt={project.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </div>
      )}
      <CardHeader className="pb-2">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-semibold text-lg text-foreground leading-tight">
            {project.title}
          </h3>
          {project.featured && (
            <Badge variant="default" className="shrink-0 text-xs">
              Featured
            </Badge>
          )}
        </div>
      </CardHeader>
      <CardContent className="flex-1 pb-4">
        <p className="text-muted-foreground text-sm leading-relaxed mb-4">
          {project.description}
        </p>
        {project.tech_stack && project.tech_stack.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {project.tech_stack.map((tech: string) => (
              <Badge key={tech} variant="secondary" className="text-xs font-normal">
                {tech}
              </Badge>
            ))}
          </div>
        )}
      </CardContent>
      {(project.live_url || project.github_url) && (
        <CardFooter className="gap-2 pt-0">
          {project.live_url && (
            <Button asChild size="sm" className="flex-1">
              <a href={project.live_url} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="w-3.5 h-3.5 mr-1.5" />
                View Live
              </a>
            </Button>
          )}
          {project.github_url && (
            <Button asChild size="sm" variant="outline" className="flex-1">
              <a href={project.github_url} target="_blank" rel="noopener noreferrer">
                <Github className="w-3.5 h-3.5 mr-1.5" />
                Source
              </a>
            </Button>
          )}
        </CardFooter>
      )}
    </Card>
  );
};
