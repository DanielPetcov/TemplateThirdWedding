import TextWithGradient from "../TextWithGradient";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "@/components/ui/carousel";

export default function GallerySlider({
  title,
  images,
  className,
}: {
  title: string;
  images: string[];
  className?: string;
}) {
  return (
    <div className={className}>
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
