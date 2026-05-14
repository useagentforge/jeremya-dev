import { SectionHeading } from "@/components/shared/SectionHeading";
import { SectionWrapper } from "@/components/shared/SectionWrapper";
import { Button } from "@/components/ui/button";
import { useProjects } from "@/features/portfolio/hooks/useProjects";
import { Loader2 } from "lucide-react";
import { ProjectCard } from "./ProjectCard";

export const PortfolioSection = () => {
  const { projects, isLoading, error } = useProjects();

  return (
    <SectionWrapper id="portfolio">
      <SectionHeading
        eyebrow="Portfolio"
        title="Recent Work"
        description="A selection of projects I've built — from SaaS products to bespoke client solutions."
      />

      {isLoading && (
        <div className="flex justify-center items-center py-16">
          <Loader2 className="w-6 h-6 animate-spin text-muted-foreground" />
        </div>
      )}

      {error && (
        <p className="text-center text-muted-foreground py-16">
          Couldn't load projects right now. Try refreshing.
        </p>
      )}

      {!isLoading && !error && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>

          {projects.length === 0 && (
            <p className="text-center text-muted-foreground py-16">
              No projects to show yet — check back soon.
            </p>
          )}

          {projects.length > 0 && (
            <div className="mt-10 text-center">
              <Button variant="outline" size="lg" asChild>
                <a
                  href="https://github.com/jeremya"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View More on GitHub
                </a>
              </Button>
            </div>
          )}
        </>
      )}
    </SectionWrapper>
  );
};
