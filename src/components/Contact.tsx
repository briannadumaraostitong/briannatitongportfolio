import { contact } from "@/data/site";
import { ButtonLink } from "./ButtonLink";
import { FadeIn } from "./FadeIn";
import { GitHubIcon, LinkedInIcon, MailIcon } from "./icons";

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="container-page section-y">
      <FadeIn>
        <div className="mx-auto max-w-[720px] rounded-card border border-border bg-surface px-6 py-10 text-center shadow-[0_1px_2px_rgba(15,23,42,0.04)] md:px-12 md:py-14">
          <h2
            id="contact-title"
            className="text-[28px] font-bold leading-tight tracking-[-0.02em] md:text-[36px]"
          >
            Let&apos;s connect
          </h2>
          <p className="mx-auto mt-3 max-w-[48ch] text-[16px] text-text-muted md:text-[17px]">
            I&apos;m open to OJT/internship opportunities for 2027. Feel free to reach out.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
            <ButtonLink href={contact.emailHref} variant="primary">
              <MailIcon />
              Email me
            </ButtonLink>
            <ButtonLink href={contact.linkedin} variant="secondary" external>
              <LinkedInIcon />
              LinkedIn
            </ButtonLink>
            <ButtonLink href={contact.github} variant="secondary" external>
              <GitHubIcon />
              GitHub
            </ButtonLink>
          </div>
        </div>
      </FadeIn>
    </section>
  );
}
