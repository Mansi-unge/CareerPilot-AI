
export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}) {
  return (
    <div
      className={`
        max-w-2xl
        ${align === "center" ? "mx-auto text-center" : ""}
      `}
    >
      {eyebrow && (
        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-[#718675]">
          {eyebrow}
        </p>
      )}

      <h2 className="text-3xl font-semibold tracking-tight text-[#171717] sm:text-4xl lg:text-[46px] lg:leading-[1.15]">
        {title}
      </h2>

      {description && (
        <p className="mt-5 text-base leading-7 text-[#73736D] sm:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}
