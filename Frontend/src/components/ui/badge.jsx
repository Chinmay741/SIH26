import * as React from "react";
import { cva } from "class-variance-authority";
import { cn } from "../../lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-[#60a77e] focus:ring-offset-2",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-[#60a77e] text-white shadow hover:bg-[#498a65]",
        secondary:
          "border-[#a2d1b6] bg-[#e5f2eb] text-[#022b17] hover:bg-[#cce4d6]",
        outline:
          "border-[#d6e4dc] text-[#022b17] bg-white",
        stable:
          "border-[#a2d1b6] bg-[#e5f2eb] text-[#022b17] font-medium",
        watch:
          "border-amber-300 bg-amber-50 text-amber-900 font-medium",
        declining:
          "border-rose-300 bg-rose-50 text-rose-900 font-medium",
        water:
          "border-[#a2d1b6] bg-[#e5f2eb] text-[#022b17] font-medium",
        accent:
          "border-[#3a2205]/30 bg-[#3a2205]/10 text-[#3a2205] font-medium",
        muted:
          "border-[#d6e4dc] bg-[#f4f9f6] text-[#4b6656] font-normal",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

function Badge({ className, variant, ...props }) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
