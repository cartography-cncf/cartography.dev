import { ThemedLogo } from "./ThemedLogo";

export function Logo({ className = "" }: { className?: string }) {
  return <ThemedLogo name="cartography-logo" alt="Cartography" width={400} height={100} className={className} />;
}
