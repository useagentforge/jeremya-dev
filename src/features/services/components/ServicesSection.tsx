import {
  Code2,
  Layers,
  Database,
  Zap,
  Globe,
  Bot,
  type LucideIcon,
} from "lucide-react";
import { SectionWrapper } from "@/components/shared/SectionWrapper";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ServiceCard } from "./ServiceCard";

interface ServiceItem {
  icon: LucideIcon;
  title: string;
  description: string;
  highlights: string[];
}

const SERVICES: ServiceItem[] = [
  {
    icon: Code2,
    title: "Web Application Development",
    description:
      "Full-stack web apps built with modern tooling — fast, accessible, and built to scale.",
    highlights: [
      "React + TypeScript frontends",
      "REST & GraphQL APIs",
      "Performance optimisation",
      "Accessibility (WCAG 2.1)",
    ],
  },
  {
    icon: Layers,
    title: "Frontend Architecture",
    description:
      "Component systems, design tokens, and frontend infrastructure that your whole team can build on.",
    highlights: [
      "Design system setup",
      "Tailwind CSS + Shadcn/ui",
      "Monorepo configuration",
      "Code review & mentoring",
    ],
  },
  {
    icon: Database,
    title: "Backend & Database",
    description:
      "Reliable backend services with solid data models — whether that's Supabase, Convex, or a custom API.",
    highlights: [
      "Supabase & PostgreSQL",
      "Convex real-time backends",
      "Auth & row-level security",
      "Database schema design",
    ],
  },
  {
    icon: Globe,
    title: "Headless CMS & Content Sites",
    description:
      "Marketing sites and content platforms that are fast to load and easy to manage.",
    highlights: [
      "Next.js & React Router",
      "Sanity, Contentful, Payload",
      "SEO & Core Web Vitals",
      "Vercel deployments",
    ],
  },
  {
    icon: Zap,
    title: "SaaS Product Development",
    description:
      "End-to-end SaaS builds — from MVP to production, including auth, billing, and dashboards.",
    highlights: [
      "Stripe billing integration",
      "Auth flows & permissions",
      "Dashboard UIs",
      "Usage analytics",
    ],
  },
  {
    icon: Bot,
    title: "AI Integration",
    description:
      "Practical AI features embedded into your product — not gimmicks, but things users actually want.",
    highlights: [
      "OpenAI & Anthropic APIs",
      "Retrieval-augmented generation",
      "AI agent workflows",
      "MCP integrations",
    ],
  },
];

export const ServicesSection = () => (
  <SectionWrapper id="services" muted>
    <SectionHeading
      eyebrow="What I do"
      title="Services"
      description="I help startups and businesses build web products that are fast, well-engineered, and a pleasure to use."
    />
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {SERVICES.map((service) => (
        <ServiceCard key={service.title} {...service} />
      ))}
    </div>
  </SectionWrapper>
);
