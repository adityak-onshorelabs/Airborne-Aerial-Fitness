import Image from "next/image";
import { ART, classArt } from "@/lib/content";
import { formatIcon, IconSparkle } from "@/components/ui/icons";

/**
 * The client's class icon artwork for a class name (see `classArt` in
 * lib/content). A combined class (e.g. "Aerial Silk & Hoop") shows its icons
 * side by side. Classes with no artwork yet (e.g. Dance Fitness) fall back to
 * the older teal line icon so the card never renders empty.
 */
export function ClassIcon({
  name,
  className = "h-16",
}: {
  name: string;
  /** Sets the icon height; width follows each artwork's own proportions. */
  className?: string;
}) {
  const keys = classArt[name];

  if (!keys || keys.length === 0) {
    const Fallback = formatIcon[name] ?? IconSparkle;
    return (
      <span className={`flex items-end ${className}`}>
        <Fallback className="h-full w-auto text-teal" />
      </span>
    );
  }

  return (
    <span className={`flex items-end gap-2 ${className}`}>
      {keys.map((k) => (
        <Image
          key={k}
          src={ART[k]}
          alt=""
          width={240}
          height={240}
          sizes="8rem"
          className="h-full w-auto object-contain"
        />
      ))}
    </span>
  );
}
