import { Card, CardContent } from "@/components/ui/card";
import type { TestimonialRow } from "@/types/database";
import { Star } from "lucide-react";

export interface TestimonialCardProps {
  testimonial: TestimonialRow;
}

export const TestimonialCard = ({ testimonial }: TestimonialCardProps) => {
  return (
    <Card className="bg-card border-border h-full flex flex-col">
      <CardContent className="pt-6 flex flex-col flex-1">
        {/* Star rating */}
        <div className="flex gap-0.5 mb-4">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className={`w-4 h-4 ${
                i < testimonial.rating
                  ? "fill-primary text-primary"
                  : "fill-muted text-muted"
              }`}
            />
          ))}
        </div>

        {/* Quote */}
        <blockquote className="text-muted-foreground text-sm leading-relaxed flex-1 mb-6">
          &ldquo;{testimonial.content}&rdquo;
        </blockquote>

        {/* Author */}
        <div className="flex items-center gap-3 mt-auto border-t border-border pt-4">
          {testimonial.author_avatar_url ? (
            <img
              src={testimonial.author_avatar_url}
              alt={testimonial.author_name}
              className="w-10 h-10 rounded-full object-cover"
            />
          ) : (
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-semibold text-sm">
              {testimonial.author_name.charAt(0)}
            </div>
          )}
          <div>
            <p className="font-semibold text-foreground text-sm">
              {testimonial.author_name}
            </p>
            <p className="text-muted-foreground text-xs">
              {testimonial.author_role}, {testimonial.author_company}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
