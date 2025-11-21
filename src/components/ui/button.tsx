"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-lg text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default:
          "bg-bleu-nuit text-blanc-casse hover:bg-bleu-900 focus-visible:ring-bleu-nuit",
        primary:
          "bg-rouge text-blanc-casse hover:bg-rouge-600 focus-visible:ring-rouge",
        secondary:
          "bg-bleu text-blanc-casse hover:bg-bleu-600 focus-visible:ring-bleu",
        outline:
          "border-2 border-bleu-nuit bg-transparent text-bleu-nuit hover:bg-bleu-nuit hover:text-blanc-casse",
        ghost:
          "text-bleu-nuit hover:bg-bleu-50 hover:text-bleu-900",
        link:
          "text-bleu underline-offset-4 hover:underline",
        destructive:
          "bg-rouge text-blanc-casse hover:bg-rouge-700 focus-visible:ring-rouge",
      },
      size: {
        default: "h-11 px-6 py-2",
        sm: "h-9 px-4 text-xs",
        lg: "h-12 px-8 text-base",
        xl: "h-14 px-10 text-lg",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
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
