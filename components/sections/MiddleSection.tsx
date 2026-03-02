"use client";

import useFadeIn from "@/hooks/useFadeIn";
import TextWithGradient from "../TextWithGradient";
import { cn } from "@/lib/utils";

export default function MiddleSection({ className }: { className?: string }) {
  const { ref, isVisible } = useFadeIn({ threshold: 0.3 });

  return (
    <h2
      ref={ref}
      className={cn(
        "transition-opacity duration-1000 ease-in-out",
        isVisible ? "opacity-100" : "opacity-0",
        className,
      )}
    >
      <img src="/flower-1.png" className="max-w-15 lg:max-w-20 mx-auto" />
      <TextWithGradient className="text-wrap">
        Există o singură fericire în această viață: să iubești și să fii iubit
      </TextWithGradient>
    </h2>
  );
}
