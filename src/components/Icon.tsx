import { icons, type LucideIcon } from "lucide-react";
import type { LucideName } from "@/components/icons/lucide";

/** Single interface icon source: Lucide React. Legacy names are aliases only. */
const ALIASES = {
  spark: "Sparkles", store: "ShoppingBag", comics: "PanelsTopLeft",
  interactive: "GitBranch", discover: "Compass", read: "BookOpen",
  members: "Users", calm: "Leaf", chat: "MessageCircle", write: "PenLine",
  save: "Bookmark", streak: "Flame", home: "House", library: "LibraryBig",
  profile: "UserRound", target: "Target",
} as const satisfies Record<string, keyof typeof icons>;

export type IconName = keyof typeof ALIASES | LucideName;
const toPascalCase = (name: string) =>
  name.split("-").map((part) => part.charAt(0).toUpperCase() + part.slice(1)).join("");

export default function Icon({
  name, size = 20, strokeWidth = 1.75, label, style, className,
}: {
  name: IconName; size?: number | string; strokeWidth?: number;
  label?: string; style?: React.CSSProperties; className?: string;
}) {
  const exportName = ALIASES[name as keyof typeof ALIASES] ?? toPascalCase(name);
  const LucideIconComponent = icons[exportName as keyof typeof icons] as LucideIcon | undefined;
  if (!LucideIconComponent) {
    if (process.env.NODE_ENV !== "production") console.warn(`Unknown LYBRY Lucide icon: ${name}`);
    return null;
  }
  return (
    <LucideIconComponent
      size={size} strokeWidth={strokeWidth}
      aria-hidden={label ? undefined : true} aria-label={label}
      role={label ? "img" : undefined} focusable="false"
      className={className ? `ic ${className}` : "ic"}
      style={{ flexShrink: 0, verticalAlign: "-0.15em", ...style }}
    />
  );
}
