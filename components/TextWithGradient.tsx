import { cn } from "@/lib/utils";
import { ReactNode } from "react";

export default function TextWithGradient({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "bg-linear-to-b from-[#D19E49] to-black bg-clip-text text-transparent",
        className,
      )}
    >
      {children}
    </div>
  );
}
