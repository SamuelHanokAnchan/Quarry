export default function SectionHeading({
  eyebrow,
  heading,
  description,
  align = "left",
}: {
  eyebrow: string;
  heading: React.ReactNode;
  description?: string;
  align?: "left" | "center";
}) {
  const isCenter = align === "center";

  return (
    <div className={`flex flex-col ${isCenter ? "items-center text-center" : "items-start text-left"}`}>
      <p className="font-jakarta text-[11px] font-bold uppercase tracking-[0.15em] text-accent">
        {eyebrow}
      </p>
      <h2
        className={`mt-4 font-inter text-3xl font-extrabold uppercase leading-[1.1] tracking-tight text-white sm:text-4xl md:text-5xl ${
          isCenter ? "max-w-3xl" : "max-w-2xl"
        }`}
      >
        {heading}
      </h2>
      {description && (
        <p
          className={`mt-5 text-[15px] leading-relaxed text-white/60 ${
            isCenter ? "max-w-2xl" : "max-w-xl"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
