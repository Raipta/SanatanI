import * as React from "react";
import { cn } from "@/lib/utils";

export function Badge({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-saffron/30 bg-saffron-50 px-3 py-1 text-xs font-semibold text-saffron-600",
        "dark:border-saffron-600/30 dark:bg-saffron-600/10 dark:text-saffron-400",
        className
      )}
    >
      {children}
    </span>
  );
}
