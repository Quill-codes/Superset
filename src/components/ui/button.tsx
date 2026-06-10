import * as React from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "ghost" | "white" | "black";
  size?: "default" | "large" | "sm";
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "default", ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center whitespace-nowrap font-normal uppercase transition-colors outline-none disabled:pointer-events-none disabled:opacity-50",
          "rounded-standard", // 0px border radius
          {
            // Variants
            "bg-lambo-gold text-black hover:bg-lambo-dark-gold":
              variant === "primary",
            "bg-transparent text-white border border-white/50 opacity-50 hover:opacity-70 hover:bg-teal-action hover:border-teal-action hover:text-white":
              variant === "ghost",
            "bg-white text-charcoal hover:bg-smoke": variant === "white",
            "bg-black text-white hover:bg-dark-iron border border-charcoal":
              variant === "black",
            
            // Sizes
            "px-6 py-4 text-btn-lg": size === "large",
            "px-4 py-3 text-btn-base": size === "default",
            "px-3 py-2 text-btn-sm": size === "sm",
          },
          className
        )}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button };
