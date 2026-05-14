import { supabase } from "@/lib/supabase";
import type { ProjectRow } from "@/types/database";
import { useEffect, useState } from "react";

interface UseProjectsResult {
  projects: ProjectRow[];
  isLoading: boolean;
  error: string | null;
}

export const useProjects = (): UseProjectsResult => {
  const [projects, setProjects] = useState<ProjectRow[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProjects = async () => {
      setIsLoading(true);
      setError(null);

      const { data, error: supabaseError } = await supabase
        .from("projects")
        .select("*")
        .order("sort_order", { ascending: true })
        .limit(12);

      if (supabaseError) {
        setError("Couldn't load projects. Please try refreshing.");
        setIsLoading(false);
        return;
      }

      setProjects(data ?? []);
      setIsLoading(false);
    };

    void fetchProjects();
  }, []);

  return { projects, isLoading, error };
};
