"use client";

import useFadeIn from "@/hooks/useFadeIn";
import TextWithGradient from "../TextWithGradient";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "@/components/ui/carousel";
import { cn } from "@/lib/utils";

export default function GallerySlider({
  title,
  images,
  className,
}: {
  title: string;
  images: string[];
  className?: string;
}) {
  const { ref, isVisible } = useFadeIn({ threshold: 0.8 });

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
      <Carousel
        opts={{
          align: "start",
        }}
        className="w-full"
      >
        <div className="ml-auto w-fit hidden lg:flex items-center gap-5 mb-2">
          <CarouselPrevious />
          <CarouselNext />
        </div>
        <CarouselContent>
          {images.map((img, index) => (
            <CarouselItem key={index} className="basis-auto">
              <div className="p-1">
                <img src={img} className="max-h-70" />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    </div>
  );
}
