import { cn } from "@/lib/utils";

export interface SectionWrapperProps {
  id?: string;
  className?: string;
  children: React.ReactNode;
  muted?: boolean;
}

export const SectionWrapper = ({
  id,
  className,
  children,
  muted = false,
}: SectionWrapperProps) => (
  <section
    id={id}
    className={cn(
      "section-padding",
      muted && "bg-muted/40",
      className
    )}
  >
    <div className="mx-auto max-w-6xl px-6 lg:px-8">{children}</div>
  </section>
);
