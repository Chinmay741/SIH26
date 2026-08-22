import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva } from "class-variance-authority";
import { cn } from "../../lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60a77e] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 select-none",
  {
    variants: {
      variant: {
        default:
          "bg-[#60a77e] text-white hover:bg-[#498a65] active:bg-[#3a6d51] shadow-sm",
        primary:
          "bg-[#60a77e] text-white hover:bg-[#498a65] active:bg-[#3a6d51] shadow-sm",
        secondary:
          "bg-[#a2d1b6]/30 text-[#022b17] hover:bg-[#a2d1b6]/50 active:bg-[#a2d1b6]/70 border border-[#a2d1b6]",
        outline:
          "border border-[#d6e4dc] bg-white text-[#022b17] hover:bg-[#f4f9f6] hover:text-[#022b17] active:bg-[#e5f2eb]",
        ghost:
          "text-[#022b17] hover:bg-[#e5f2eb]/60 hover:text-[#022b17] active:bg-[#cce4d6]/60",
        link:
          "text-[#60a77e] underline-offset-4 hover:underline p-0 h-auto font-normal",
        subtle:
          "bg-[#e5f2eb] text-[#022b17] hover:bg-[#cce4d6] border border-[#a2d1b6]",
        accent:
          "bg-[#3a2205] text-white hover:bg-[#5c370d] active:bg-[#281703] shadow-sm",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-8 rounded-md px-3 text-xs",
        lg: "h-11 rounded-md px-6 text-base font-semibold",
        icon: "h-9 w-9",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

const Button = React.forwardRef(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
