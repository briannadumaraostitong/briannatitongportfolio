// Eyebrow label + H2 used at the top of each section.
// `id` goes on the h2 so the <section> can point at it with aria-labelledby.
type SectionHeadingProps = {
  id: string;
  eyebrow?: string;
  title: string;
  className?: string;
};

export function SectionHeading({ id, eyebrow, title, className = "" }: SectionHeadingProps) {
  return (
    <div className={className}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2
        id={id}
        className="mt-2 text-[28px] font-bold leading-tight tracking-[-0.02em] md:text-[36px]"
      >
        {title}
      </h2>
    </div>
  );
}
