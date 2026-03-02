import { MapPin } from "lucide-react";
import TextWithGradient from "../TextWithGradient";
import { cn } from "@/lib/utils";

export default function MainSection({ className }: { className?: string }) {
  return (
    <div className={cn("grid lg:grid-cols-3 gap-15 lg:gap-0", className)}>
      <div className=" space-y-6">
        <TextWithGradient className="text-2xl">Marriage</TextWithGradient>
        <TextWithGradient className="space-y-4">
          <div>10:00 AM to 1:00 PM</div>

          <div>Jl. Pemuda sesat , Gang.Petir No.12, Jakarta Selatan</div>
        </TextWithGradient>

        <div className="flex items-center">
          <MapPin className="text-[#D19E49]" size={20} />
          <TextWithGradient className="border-b border-[#D19E49]">
            Direct Location
          </TextWithGradient>
        </div>
      </div>

      <div className="flex items-center justify-center">
        <div className="relative">
          <img src="/couple-wheet.png" className="-rotate-15 w-60" />
          <img src="/leaf.png" className="absolute w-16 -bottom-6 left-0" />
          <img
            src="/flower-2.png"
            className="absolute w-16 -top-5 -translate-y-1/2 right-0"
          />
        </div>
      </div>
      <div className="flex flex-col  justify-end ">
        <div className="ml-auto space-y-6 text-right">
          <TextWithGradient className="text-2xl ">Reception</TextWithGradient>
          <TextWithGradient className="space-y-4">
            <div className="">10:00 AM to 1:00 PM</div>

            <div className=" text-wrap">
              Jl. Pemuda sesat , Gang.Petir No.12, Jakarta Selatan
            </div>
          </TextWithGradient>

          <div className="flex items-center justify-end ">
            <MapPin className="text-[#D19E49]" size={20} />
            <TextWithGradient className="border-b border-[#D19E49]">
              Direct Location
            </TextWithGradient>
          </div>
        </div>
      </div>
    </div>
  );
}
