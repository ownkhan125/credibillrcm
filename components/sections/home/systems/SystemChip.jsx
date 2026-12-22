import Image from "next/image";

/*
  One EHR system in the Systems marquee: its logo mark and its name, on a
  raised chip (.system-chip in styles/cards.css).
  `logo` is the file name in public/images/logos/ehr/ (without .svg).
  The name is the visible text, so the mark is decorative (empty alt).

  Usage: <SystemChip logo="tebra">tebra</SystemChip>
*/
const MARK_SIZE = 28;

export default function SystemChip({ logo, children }) {
  return (
    <span className="system-chip neu-raised-sm">
      <Image src={`/images/logos/ehr/${logo}.svg`} alt="" width={MARK_SIZE} height={MARK_SIZE} className="system-chip-mark" />
      {children}
    </span>
  );
}
