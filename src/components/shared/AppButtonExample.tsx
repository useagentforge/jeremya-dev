import { useState } from "react";
import { ArrowRight, Mail, Trash2 } from "lucide-react";
import { AppButton } from "./AppButton";

/**
 * AppButtonExample
 *
 * Developer reference — shows every variant, size, and state in one place.
 * Not intended for production use; wire up to a /dev route if needed.
 */
export const AppButtonExample = () => {
  const [isLoading, setIsLoading] = useState(false);

  const simulateAsync = () => {
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 2000);
  };

  return (
    <div className="flex flex-col gap-10 p-10 max-w-2xl">

      {/* ── Variants ────────────────────────────────────────────────────── */}
      <section className="flex flex-col gap-3">
        <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
          Variants
        </h2>
        <div className="flex flex-wrap gap-3">
          <AppButton variant="default">Default</AppButton>
          <AppButton variant="secondary">Secondary</AppButton>
          <AppButton variant="outline">Outline</AppButton>
          <AppButton variant="ghost">Ghost</AppButton>
          <AppButton variant="destructive">Destructive</AppButton>
          <AppButton variant="link">Link</AppButton>
          <AppButton variant="brand">Brand</AppButton>
        </div>
      </section>

      {/* ── Sizes ───────────────────────────────────────────────────────── */}
      <section className="flex flex-col gap-3">
        <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
          Sizes
        </h2>
        <div className="flex flex-wrap items-center gap-3">
          <AppButton size="sm">Small</AppButton>
          <AppButton size="default">Default</AppButton>
          <AppButton size="lg">Large</AppButton>
          <AppButton size="xl">Extra Large</AppButton>
        </div>
      </section>

      {/* ── Icons ───────────────────────────────────────────────────────── */}
      <section className="flex flex-col gap-3">
        <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
          With Icons
        </h2>
        <div className="flex flex-wrap gap-3">
          <AppButton leftIcon={<Mail />}>Send Email</AppButton>
          <AppButton variant="brand" rightIcon={<ArrowRight />}>
            Get Started
          </AppButton>
          <AppButton variant="destructive" leftIcon={<Trash2 />}>
            Delete
          </AppButton>
          <AppButton variant="outline" leftIcon={<Mail />} rightIcon={<ArrowRight />}>
            Both Icons
          </AppButton>
        </div>
      </section>

      {/* ── Loading state ────────────────────────────────────────────────── */}
      <section className="flex flex-col gap-3">
        <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
          Loading State
        </h2>
        <div className="flex flex-wrap gap-3">
          {/* Controlled — click triggers a 2s fake async op */}
          <AppButton
            variant="brand"
            loading={isLoading}
            onClick={simulateAsync}
          >
            {isLoading ? "Saving…" : "Save Changes"}
          </AppButton>

          {/* Always-on loading — useful for skeleton states */}
          <AppButton variant="outline" loading>
            Fetching
          </AppButton>
        </div>
      </section>

      {/* ── Disabled ────────────────────────────────────────────────────── */}
      <section className="flex flex-col gap-3">
        <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
          Disabled
        </h2>
        <div className="flex flex-wrap gap-3">
          <AppButton disabled>Default Disabled</AppButton>
          <AppButton variant="brand" disabled>
            Brand Disabled
          </AppButton>
          <AppButton variant="outline" disabled>
            Outline Disabled
          </AppButton>
        </div>
      </section>

      {/* ── Full width ──────────────────────────────────────────────────── */}
      <section className="flex flex-col gap-3">
        <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
          Full Width
        </h2>
        <AppButton variant="brand" size="lg" className="w-full">
          Submit Application
        </AppButton>
      </section>

    </div>
  );
};

AppButtonExample.displayName = "AppButtonExample";
