import Image from "next/image";

const MARK_ASPECT = 521 / 326;

export default function Logo({
  markHeight = 30,
  textClassName = "text-xl",
}: {
  markHeight?: number;
  textClassName?: string;
}) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <Image
        src="/brand/quarry-mark.png"
        alt=""
        width={Math.round(markHeight * MARK_ASPECT)}
        height={markHeight}
        priority
        className="shrink-0"
      />
      <span className={`font-fredoka font-bold uppercase tracking-tight text-white ${textClassName}`}>
        Quarry
      </span>
    </span>
  );
}
