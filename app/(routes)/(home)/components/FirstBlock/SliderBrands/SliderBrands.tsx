"use client";
import Image from "next/image";
import Autoplay from "embla-carousel-autoplay";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import { dataBrands } from "./SliderBrands.data";
import { Reveal } from "@/components/shared/Reveal";

export function SliderBrands() {
  return (
    <Reveal
      position="bottom"
      className="flex gap-x-20 justify-center lg:pb-20 mt-5 mb-5"
    >
      <Carousel
        className="w-full max-w-6xl mx-auto"
        opts={{
    align: "start",
    slidesToScroll: 1, // Esto hace que avance de 1 en 1
    loop: true,
  }}
        plugins={[
          Autoplay({
            delay: 2500,
          }),
        ]}
      >
        <CarouselContent>
          {dataBrands.map(({ url }) => (
            <CarouselItem
              key={url}
              className="
              flex justify-center items-center
              basis-1/2 sm:basis-2/4 md:basis-1/4 lg:basis-1/6
              px-2
              "
            >
              <div className="p-4 flex justify-center items-center w-full h-24 md:h-28 lg:h-32 transition-transform hover:scale-105">
              <Image
                src={`/images/brands/${url}`}
                alt="Brand"
                width={90}
                height={90}
                className="object-contain aspect-[3/2] max-h-full"
                sizes="(max-width: 768px) 60px, (max-width: 1024px) 80px, 90px"
                priority
              />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    </Reveal>
  );
}
