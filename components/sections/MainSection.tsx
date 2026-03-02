"use client";

import { MapPin } from "lucide-react";
import TextWithGradient from "../TextWithGradient";
import { cn } from "@/lib/utils";
import Link from "next/link";
import useFadeIn from "@/hooks/useFadeIn";

export default function MainSection({ className }: { className?: string }) {
  const { ref, isVisible } = useFadeIn({ threshold: 0.8 });

  return (
    <div
      ref={ref}
      className={cn(
        "grid lg:grid-cols-3 gap-15 lg:gap-0 transition-opacity duration-1000 ease-in-out",
        isVisible ? "opacity-100" : "opacity-0",
        className,
      )}
    >
      {/* Căsătorie */}
      <div className=" space-y-6">
        <TextWithGradient className="text-2xl">Ceremonia</TextWithGradient>
        <TextWithGradient className="space-y-4">
          <div>10:00 – 13:00</div>

          <div>
            Mi Piace Ristorante & Pizzeria, str. Trandafirilor 4, Chișinău
          </div>
        </TextWithGradient>

        <Link
          href="https://maps.app.goo.gl/cjNCLtdn4fGcDj6U8"
          target="_blank"
          className="flex items-center"
        >
          <MapPin className="text-[#D19E49]" size={20} />
          <TextWithGradient className="border-b border-[#D19E49]">
            Vezi pe hartă
          </TextWithGradient>
        </Link>
      </div>

      {/* Imagine centrală */}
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

      {/* Recepție */}
      <div className="flex flex-col  justify-end ">
        <div className="ml-auto space-y-6 text-right">
          <TextWithGradient className="text-2xl ">Recepția</TextWithGradient>
          <TextWithGradient className="space-y-4">
            <div className="">14:00 – 18:00</div>

            <div className=" text-wrap">
              Mi Piace Ristorante & Pizzeria, str. Trandafirilor 4, Chișinău
            </div>
          </TextWithGradient>

          <Link
            href="https://maps.app.goo.gl/cjNCLtdn4fGcDj6U8"
            target="_blank"
            className="flex items-center justify-end "
          >
            <MapPin className="text-[#D19E49]" size={20} />
            <TextWithGradient className="border-b border-[#D19E49]">
              Vezi pe hartă
            </TextWithGradient>
          </Link>
        </div>
      </div>
    </div>
  );
}
