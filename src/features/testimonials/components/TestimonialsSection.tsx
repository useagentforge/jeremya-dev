import { SectionHeading } from "@/components/shared/SectionHeading";
import { SectionWrapper } from "@/components/shared/SectionWrapper";
import { useTestimonials } from "@/features/testimonials/hooks/useTestimonials";
import { Loader2 } from "lucide-react";
import { TestimonialCard } from "./TestimonialCard";

export const TestimonialsSection = () => {
  const { testimonials, isLoading, error } = useTestimonials();

  return (
    <SectionWrapper id="testimonials" muted>
      <SectionHeading
        eyebrow="Testimonials"
        title="What Clients Say"
        description="Don't just take my word for it — here's what people I've worked with have said."
      />

      {isLoading && (
        <div className="flex justify-center items-center py-16">
          <Loader2 className="w-6 h-6 animate-spin text-muted-foreground" />
        </div>
      )}

      {error && (
        <p className="text-center text-muted-foreground py-16">
          Couldn't load testimonials right now.
        </p>
      )}

      {!isLoading && !error && testimonials.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial) => (
            <TestimonialCard key={testimonial.id} testimonial={testimonial} />
          ))}
        </div>
      )}

      {!isLoading && !error && testimonials.length === 0 && (
        <p className="text-center text-muted-foreground py-16">
          Testimonials coming soon.
        </p>
      )}
    </SectionWrapper>
  );
};
