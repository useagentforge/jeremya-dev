import { type LucideIcon } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export interface ServiceCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  highlights: string[];
  className?: string;
}

export const ServiceCard = ({
  icon: Icon,
  title,
  description,
  highlights,
  className,
}: ServiceCardProps) => (
  <Card
    className={cn(
      "group relative overflow-hidden transition-all duration-300 hover:shadow-md hover:-translate-y-1 border-border/60",
      className
    )}
  >
    <CardHeader className="pb-4">
      <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
        <Icon className="h-6 w-6" />
      </div>
      <CardTitle className="text-lg">{title}</CardTitle>
      <CardDescription className="text-sm leading-relaxed mt-1">
        {description}
      </CardDescription>
    </CardHeader>
    <div className="px-6 pb-6">
      <ul className="space-y-1.5">
        {highlights.map((item) => (
          <li key={item} className="flex items-center gap-2 text-sm text-muted-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  </Card>
);
