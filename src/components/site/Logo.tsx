import logoAsset from "@/assets/sysiox-logo.png.asset.json";
import { cn } from "@/lib/utils";

/**
 * Official SYSIOX logo. The mark itself is never restyled — on dark surfaces
 * it sits inside a light chip so the original black mark stays readable.
 */
export function Logo({
  className,
  size = 40,
  chip = true,
  label = "SYSIOX",
}: {
  className?: string;
  size?: number;
  chip?: boolean;
  label?: string;
}) {
  return (
    <span
      className={cn(
        "inline-grid shrink-0 place-items-center overflow-hidden rounded-[22%]",
        chip && "logo-chip",
        className,
      )}
      style={{ width: size, height: size, padding: size * 0.16 }}
    >
      <img
        src={logoAsset.url}
        alt={`${label} logo`}
        width={size}
        height={size}
        className="h-full w-full object-contain"
        draggable={false}
      />
    </span>
  );
}
