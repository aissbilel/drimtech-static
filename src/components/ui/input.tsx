import * as React from "react";
import { cn } from "@/lib/utils";

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: string;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, error, ...props }, ref) => {
    return (
      <div className="w-full">
        <input
          type={type}
          className={cn(
            "flex h-11 w-full rounded-lg border border-bleu-200 bg-white px-4 py-2 text-sm text-bleu-nuit placeholder:text-bleu-300 focus:border-bleu focus:outline-none focus:ring-2 focus:ring-bleu/20 disabled:cursor-not-allowed disabled:opacity-50",
            error && "border-rouge focus:border-rouge focus:ring-rouge/20",
            className
          )}
          ref={ref}
          {...props}
        />
        {error && (
          <p className="mt-1 text-sm text-rouge">{error}</p>
        )}
      </div>
    );
  }
);
Input.displayName = "Input";

export { Input };
