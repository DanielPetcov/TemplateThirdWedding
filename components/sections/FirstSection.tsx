"use client";

import TextWithGradient from "../TextWithGradient";
import DoorImage from "../DoorImage";
import useFadeIn from "@/hooks/useFadeIn";
import { cn } from "@/lib/utils";

export default function FirstSection() {
  const { ref, isVisible } = useFadeIn({});

  return (
    <div
      ref={ref}
      className={cn(
        "transition-opacity duration-1000 ease-in-out",
        isVisible ? "opacity-100" : "opacity-0",
      )}
    >
      <div className="flex flex-col justify-center items-center mb-10">
        <TextWithGradient className="text-3xl">B & H</TextWithGradient>
        <TextWithGradient>Wedding</TextWithGradient>
      </div>

      <div className="grid lg:grid-cols-3 mb-10">
        <div className="order-2 lg:order-1 flex flex-col items-center justify-center grow text-xl text-center pr-4">
          <TextWithGradient>1 Aprilie 2022</TextWithGradient>
          <TextWithGradient>
            Sărbătorim cea mai importantă zi din viața noastră
          </TextWithGradient>
        </div>

        <DoorImage
          img="/couple-gate.png"
          className="order-1 lg:order-2 mb-10 lg:mb-0 w-40 lg:w-auto mx-auto"
        />

        <div className="lg:order-3 hidden lg:flex flex-col items-center justify-center grow text-4xl pl-4">
          <TextWithGradient>Ben</TextWithGradient>
          <TextWithGradient>&</TextWithGradient>
          <TextWithGradient>Hannah</TextWithGradient>
        </div>
      </div>
    </div>
  );
}
