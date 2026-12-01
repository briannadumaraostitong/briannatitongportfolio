import { contact, site } from "@/data/site";
import { GitHubIcon, LinkedInIcon, MailIcon } from "./icons";

const iconLinks = [
  { href: contact.emailHref, label: "Email Brianna", Icon: MailIcon, external: false },
  { href: contact.linkedin, label: "LinkedIn profile (opens in a new tab)", Icon: LinkedInIcon, external: true },
  { href: contact.github, label: "GitHub profile (opens in a new tab)", Icon: GitHubIcon, external: true },
];

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="container-page flex flex-col items-center gap-4 py-8 text-center md:flex-row md:justify-between md:text-left">
        <p className="text-[14px] text-text-subtle">© 2026 {site.name}</p>
        <ul className="flex items-center gap-1">
          {iconLinks.map(({ href, label, Icon, external }) => (
            <li key={href}>
              <a
                href={href}
                aria-label={label}
                className="inline-flex size-11 items-center justify-center rounded-button text-text-muted transition-colors hover:bg-accent-soft hover:text-accent"
                {...(external && { target: "_blank", rel: "noopener noreferrer" })}
              >
                <Icon width={20} height={20} />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
