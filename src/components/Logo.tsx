import Image from "next/image";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Image
      src="/images/cartography-logo.svg"
      alt="Cartography"
      width={400}
      height={100}
      priority
      unoptimized
      className={className}
    />
  );
}
