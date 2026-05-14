import { Github, Twitter, Linkedin, Mail } from "lucide-react";

const SOCIAL_LINKS = [
  {
    label: "GitHub",
    href: "https://github.com/jeremy-a",
    icon: Github,
  },
  {
    label: "Twitter / X",
    href: "https://x.com/Jeremy___a",
    icon: Twitter,
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/jeremy-a",
    icon: Linkedin,
  },
  {
    label: "Email",
    href: "mailto:info@nineten.co.uk",
    icon: Mail,
  },
] as const;

const FOOTER_LINKS = [
  { label: "Services", href: "/#services" },
  { label: "Work", href: "/#portfolio" },
  { label: "Testimonials", href: "/#testimonials" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
] as const;

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-6xl px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          {/* Brand */}
          <div className="space-y-3">
            <div className="font-bold text-lg tracking-tight">
              <span className="text-primary">nine</span>
              <span className="text-foreground">ten</span>
            </div>
            <p className="text-sm text-muted-foreground max-w-xs">
              Freelance web development &amp; consulting based in Doncaster, England.
            </p>
            <p className="text-sm text-muted-foreground">
              <a
                href="mailto:info@nineten.co.uk"
                className="hover:text-foreground transition-colors"
              >
                info@nineten.co.uk
              </a>
            </p>
          </div>

          {/* Nav links */}
          <nav className="flex flex-wrap gap-x-6 gap-y-2">
            {FOOTER_LINKS.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                {label}
              </a>
            ))}
          </nav>

          {/* Social */}
          <div className="flex items-center gap-3">
            {SOCIAL_LINKS.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="p-2 rounded-md text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-border text-center text-xs text-muted-foreground">
          © {currentYear} nineten. All rights reserved.
        </div>
      </div>
    </footer>
  );
};
