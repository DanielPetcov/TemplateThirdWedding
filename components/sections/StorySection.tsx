"use client";

import useFadeIn from "@/hooks/useFadeIn";
import TextWithGradient from "../TextWithGradient";
import { cn } from "@/lib/utils";

export default function StorySection({
  title,
  paragraph1,
  paragraph2,
  className,
}: {
  title: string;
  paragraph1: string;
  paragraph2: string;
  className?: string;
}) {
  const { ref, isVisible } = useFadeIn({ threshold: 0.5 });

  return (
    <div
      ref={ref}
      className={cn(
        "transition-opacity duration-1000 ease-in-out",
        isVisible ? "opacity-100" : "opacity-0",
        className,
      )}
    >
      <h2 className="mb-5">
        <TextWithGradient className="text-4xl">{title}</TextWithGradient>
      </h2>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <TextWithGradient className="text-justify">
          {paragraph1}
          <br />
          <br />

          {paragraph2}
        </TextWithGradient>
      </div>
    </div>
  );
}
