export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "left",
  as: HeadingTag = "h2",
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  as?: "h1" | "h2";
}) {
  return (
    <div className={align === "center" ? "text-center" : "text-left"}>
      {eyebrow && (
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-terracotta-deep">
          {eyebrow}
        </p>
      )}
      <HeadingTag className="mt-3 font-display text-3xl text-ink sm:text-4xl">
        {title}
      </HeadingTag>
      {subtitle && (
        <p
          className={`mt-4 max-w-2xl text-base text-ink/70 ${
            align === "center" ? "mx-auto" : ""
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
