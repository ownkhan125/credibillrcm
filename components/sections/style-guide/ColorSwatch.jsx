import { cn } from "@/lib/cn";

/*
  One color role on the style guide: a raised chip of the color + its name.
  Usage: <ColorSwatch name="primary" className="bg-primary" />
*/
export default function ColorSwatch({ name, className }) {
  return (
    <div className="flex flex-col gap-3">
      <div className={cn("h-16 rounded-2xl neu-raised-sm", className)} />
      <p className="small-text">{name}</p>
    </div>
  );
}
