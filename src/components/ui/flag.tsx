import Image from "next/image";

import { flagSrc, type CountryCode } from "@/lib/phone-country";
import { cn } from "@/lib/utils";

/** A small 3:2 country flag, decorative (the country name is always beside it). */
export function Flag({ code, className }: { code: CountryCode; className?: string }) {
  return (
    <Image
      src={flagSrc(code)}
      alt=""
      width={24}
      height={16}
      unoptimized
      className={cn("h-4 w-6 flex-none rounded-[2px] object-cover ring-1 ring-line", className)}
    />
  );
}
