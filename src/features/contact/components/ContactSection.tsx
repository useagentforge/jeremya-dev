import { SectionHeading } from "@/components/shared/SectionHeading";
import { SectionWrapper } from "@/components/shared/SectionWrapper";
import { Card, CardContent } from "@/components/ui/card";
import { Clock, Mail, MapPin } from "lucide-react";
import { ContactForm } from "./ContactForm";

const CONTACT_DETAILS = [
  {
    icon: Mail,
    label: "Email",
    value: "info@nineten.co.uk",
    href: "mailto:info@nineten.co.uk",
  },
  {
    icon: MapPin,
    label: "Based in",
    value: "Doncaster, England",
    href: null,
  },
  {
    icon: Clock,
    label: "Response time",
    value: "Within one working day",
    href: null,
  },
] as const;

export const ContactSection = () => {
  return (
    <SectionWrapper id="contact">
      <SectionHeading
        eyebrow="Get in Touch"
        title="Let's Work Together"
        description="Got a project in mind? Fill in the form and I'll get back to you within one working day."
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
        {/* Contact details sidebar */}
        <div className="space-y-4">
          {CONTACT_DETAILS.map(({ icon: Icon, label, value, href }) => (
            <Card key={label} className="bg-card border-border">
              <CardContent className="pt-5 pb-5 flex items-start gap-4">
                <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <Icon className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-0.5">{label}</p>
                  {href ? (
                    <a
                      href={href}
                      className="text-sm font-medium text-foreground hover:text-primary transition-colors"
                    >
                      {value}
                    </a>
                  ) : (
                    <p className="text-sm font-medium text-foreground">{value}</p>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}

          <Card className="bg-primary/5 border-primary/20">
            <CardContent className="pt-5 pb-5">
              <p className="text-sm text-muted-foreground leading-relaxed">
                <span className="font-semibold text-foreground">
                  Available for freelance work.
                </span>{" "}
                Whether it's a new build, an existing codebase that needs some love,
                or ongoing technical support — I'm happy to chat.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Contact form */}
        <div className="lg:col-span-2">
          <Card className="bg-card border-border">
            <CardContent className="pt-6 pb-6">
              <ContactForm />
            </CardContent>
          </Card>
        </div>
      </div>
    </SectionWrapper>
  );
};
