type SectionHeadingProps = {
  id?: string;
  title: string;
  index: string;
  size?: "xl" | "lg";
  rule?: boolean;
  className?: string;
};

/** Big Anton heading with a small mono index on the right, as in the mockup. */
export function SectionHeading({
  id,
  title,
  index,
  size = "lg",
  rule = false,
  className = "",
}: SectionHeadingProps) {
  const sizes =
    size === "xl"
      ? "text-[clamp(3.5rem,8.4vw,7.5rem)] leading-[0.87]"
      : "text-[clamp(3rem,6.7vw,6rem)] leading-[0.9]";

  return (
    <div
      className={`flex flex-wrap items-end justify-between gap-x-6 gap-y-3 pb-[18px] ${rule ? "border-b border-line" : ""} ${className}`}
    >
      <h2 id={id} className={`display ${sizes}`}>
        {title}
      </h2>
      <span className="shrink-0 label">{index}</span>
    </div>
  );
}
