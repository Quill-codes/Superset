import * as React from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "ghost" | "cream" | "pill";
  size?: "default" | "sm" | "icon";
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "default", ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center whitespace-nowrap text-base font-normal transition-all outline-none disabled:pointer-events-none disabled:opacity-50",
          "focus-visible:ring-2 focus-visible:ring-blue-500/50 focus-visible:shadow-soft-focus active:opacity-80",
          {
            // Variants
            "bg-charcoal text-cream-offwhite rounded-standard shadow-inset-dark":
              variant === "primary",
            "bg-transparent text-charcoal border border-charcoal-40 rounded-standard":
              variant === "ghost",
            "bg-cream text-charcoal rounded-standard": variant === "cream",
            "bg-cream text-charcoal rounded-pill shadow-inset-dark opacity-50 hover:opacity-100 active:opacity-80":
              variant === "pill",
            
            // Sizes
            "h-10 px-4 py-2": size === "default",
            "h-9 rounded-md px-3 text-sm": size === "sm",
            "h-10 w-10": size === "icon",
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
