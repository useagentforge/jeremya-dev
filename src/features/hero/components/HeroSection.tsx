import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Code2, Sparkles } from "lucide-react";

const TECH_BADGES = [
  "React", "TypeScript", "Supabase", "Node.js", "Tailwind CSS", "AI Integration",
];

export const HeroSection = () => {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-primary/5 pointer-events-none" />
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 w-64 h-64 bg-primary/3 rounded-full blur-2xl pointer-events-none" />

      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
        <div className="max-w-4xl mx-auto text-center">
          {/* Availability badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 mb-8">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-sm text-muted-foreground">
              Available for freelance projects
            </span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground tracking-tight mb-6 leading-tight">
            Full-Stack Web Development{" "}
            <span className="text-primary">for Ambitious Businesses</span>
          </h1>

          {/* Subheadline */}
          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
            I'm Jeremy — a freelance developer based in Doncaster building fast, modern web
            applications. From bespoke React apps to SaaS products, I turn ideas into
            production-ready software.
          </p>

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-14">
            <Button
              size="lg"
              className="text-base px-8"
              onClick={() => scrollToSection("contact")}
            >
              Start a Project
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-base px-8"
              onClick={() => scrollToSection("portfolio")}
            >
              <Code2 className="w-4 h-4 mr-2" />
              View My Work
            </Button>
          </div>

          {/* Tech stack badges */}
          <div className="flex flex-wrap justify-center gap-2">
            <span className="text-xs text-muted-foreground mr-1 flex items-center gap-1">
              <Sparkles className="w-3 h-3" /> Tech I work with:
            </span>
            {TECH_BADGES.map((tech) => (
              <Badge key={tech} variant="secondary" className="text-xs font-normal">
                {tech}
              </Badge>
            ))}
          </div>
        </div>

        {/* Stats row */}
        <div className="mt-20 grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-3xl mx-auto">
          {STATS.map(({ value, label }) => (
            <div key={label} className="text-center">
              <p className="text-3xl font-bold text-foreground mb-1">{value}</p>
              <p className="text-sm text-muted-foreground">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const STATS = [
  { value: "8+", label: "Years experience" },
  { value: "50+", label: "Projects delivered" },
  { value: "100%", label: "Remote-friendly" },
  { value: "1 day", label: "Response time" },
];
