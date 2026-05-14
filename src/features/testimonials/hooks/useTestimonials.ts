import { supabase } from "@/lib/supabase";
import type { TestimonialRow } from "@/types/database";
import { useEffect, useState } from "react";

interface UseTestimonialsResult {
  testimonials: TestimonialRow[];
  isLoading: boolean;
  error: string | null;
}

export const useTestimonials = (): UseTestimonialsResult => {
  const [testimonials, setTestimonials] = useState<TestimonialRow[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchTestimonials = async () => {
      setIsLoading(true);
      setError(null);

      const { data, error: supabaseError } = await supabase
        .from("testimonials")
        .select("*")
        .eq("featured", true)
        .order("sort_order", { ascending: true })
        .limit(6);

      if (supabaseError) {
        setError("Couldn't load testimonials.");
        setIsLoading(false);
        return;
      }

      setTestimonials(data ?? []);
      setIsLoading(false);
    };

    void fetchTestimonials();
  }, []);

  return { testimonials, isLoading, error };
};
