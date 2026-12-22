import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/cn";

/*
  The CrediBill RCM logo, linking home. Image: public/images/logos/credibill-logo-horizontal.png
  (transparent PNG, so it sits on any light surface).

  Usage: <Logo className="h-12" />
*/
// The size it is shown at (same ratio as the file, 1695 x 379), so the
// browser downloads a small version.
const LOGO_WIDTH = 268;
const LOGO_HEIGHT = 60;

export default function Logo({ className, priority = false }) {
  return (
    <Link href="/" className={cn("site-logo", className)} aria-label="CrediBill RCM home">
      <Image
        src="/images/logos/credibill-logo-horizontal.png"
        alt="CrediBill RCM Medical Billing Solutions"
        width={LOGO_WIDTH}
        height={LOGO_HEIGHT}
        priority={priority}
        className="site-logo-image"
      />
    </Link>
  );
}
