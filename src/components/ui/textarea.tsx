import * as React from "react";
import { cn } from "@/lib/utils";

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  error?: string;
}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, error, ...props }, ref) => {
    return (
      <div className="w-full">
        <textarea
          className={cn(
            "flex min-h-[120px] w-full rounded-lg border border-bleu-200 bg-white px-4 py-3 text-sm text-bleu-nuit placeholder:text-bleu-300 focus:border-bleu focus:outline-none focus:ring-2 focus:ring-bleu/20 disabled:cursor-not-allowed disabled:opacity-50",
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
Textarea.displayName = "Textarea";

export { Textarea };
