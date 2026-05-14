import { cn } from "@/lib/utils";

export interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  centered?: boolean;
  className?: string;
}

export const SectionHeading = ({
  eyebrow,
  title,
  description,
  centered = false,
  className,
}: SectionHeadingProps) => (
  <div
    className={cn(
      "mb-12 max-w-2xl",
      centered && "mx-auto text-center",
      className
    )}
  >
    {eyebrow && (
      <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary">
        {eyebrow}
      </p>
    )}
    <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
      {title}
    </h2>
    {description && (
      <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
        {description}
      </p>
    )}
  </div>
);
