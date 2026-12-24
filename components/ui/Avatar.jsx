import Image from "next/image";
import { cn } from "@/lib/cn";

/*
  Round neumorphic photo of a person (styles/cards.css): a raised ring
  around a pressed-in photo, zoomed in on the face. The name is always
  written next to it, so the photo is decorative to screen readers.
  Sizes: "md" (default), "lg".
  Other props (such as data-build="pop") go to the element.

  Usage: <Avatar src="/images/team/huzzaifa-mohammad.jpg" size="lg" />
*/
const sizeClasses = { md: "", lg: "avatar-lg" };
const imageSizes = { md: "96px", lg: "128px" };

export default function Avatar({ src, size = "md", className, ...props }) {
  return (
    <span className={cn("avatar neu-raised-sm", sizeClasses[size], className)} aria-hidden="true" {...props}>
      <span className="avatar-core neu-inset-sm">
        <Image src={src} alt="" fill sizes={imageSizes[size]} className="avatar-photo" />
      </span>
    </span>
  );
}
