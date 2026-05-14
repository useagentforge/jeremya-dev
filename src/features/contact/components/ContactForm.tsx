import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useContactForm } from "@/features/contact/hooks/useContactForm";
import { CheckCircle2, Loader2, Send } from "lucide-react";

const SERVICE_OPTIONS = [
  { value: "web-development", label: "Web Development" },
  { value: "react-typescript", label: "React / TypeScript" },
  { value: "supabase", label: "Supabase / Database" },
  { value: "ai-integration", label: "AI Integration" },
  { value: "consultancy", label: "Technical Consultancy" },
  { value: "other", label: "Something Else" },
];

const BUDGET_OPTIONS = [
  { value: "under-1k", label: "Under £1,000" },
  { value: "1k-5k", label: "£1,000 – £5,000" },
  { value: "5k-15k", label: "£5,000 – £15,000" },
  { value: "15k-plus", label: "£15,000+" },
  { value: "ongoing", label: "Ongoing retainer" },
  { value: "unsure", label: "Not sure yet" },
];

export const ContactForm = () => {
  const { formData, status, errorMessage, updateField, submit } = useContactForm();

  if (status === "success") {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center gap-4">
        <CheckCircle2 className="w-12 h-12 text-primary" />
        <h3 className="text-xl font-semibold text-foreground">Message sent!</h3>
        <p className="text-muted-foreground max-w-sm">
          Thanks for getting in touch. I'll get back to you within one working day.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        void submit();
      }}
      noValidate
      className="space-y-5"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="space-y-1.5">
          <Label htmlFor="name">Name *</Label>
          <Input
            id="name"
            type="text"
            placeholder="Jane Smith"
            value={formData.name}
            onChange={(e) => updateField("name", e.target.value)}
            disabled={status === "submitting"}
            required
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="email">Email *</Label>
          <Input
            id="email"
            type="email"
            placeholder="jane@example.com"
            value={formData.email}
            onChange={(e) => updateField("email", e.target.value)}
            disabled={status === "submitting"}
            required
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="company">Company / Organisation</Label>
        <Input
          id="company"
          type="text"
          placeholder="Acme Ltd (optional)"
          value={formData.company}
          onChange={(e) => updateField("company", e.target.value)}
          disabled={status === "submitting"}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="space-y-1.5">
          <Label htmlFor="service">I need help with</Label>
          <select
            id="service"
            value={formData.budget}
            onChange={(e) => updateField("budget", e.target.value)}
            disabled={status === "submitting"}
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 text-foreground"
          >
            <option value="">Select a service…</option>
            {SERVICE_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="budget">Budget range</Label>
          <select
            id="budget"
            value={formData.budget}
            onChange={(e) => updateField("budget", e.target.value)}
            disabled={status === "submitting"}
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 text-foreground"
          >
            <option value="">Select a range…</option>
            {BUDGET_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="message">Message *</Label>
        <Textarea
          id="message"
          placeholder="Tell me about your project — what you're building, what you need, and any deadlines…"
          value={formData.message}
          onChange={(e) => updateField("message", e.target.value)}
          disabled={status === "submitting"}
          rows={5}
          required
        />
      </div>

      {errorMessage && (
        <p className="text-sm text-destructive" role="alert">
          {errorMessage}
        </p>
      )}

      <Button
        type="submit"
        size="lg"
        className="w-full sm:w-auto"
        disabled={status === "submitting"}
      >
        {status === "submitting" ? (
          <>
            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
            Sending…
          </>
        ) : (
          <>
            <Send className="w-4 h-4 mr-2" />
            Send Message
          </>
        )}
      </Button>
    </form>
  );
};
