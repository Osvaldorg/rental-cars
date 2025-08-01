"use client";

import { Car } from "@/lib/generated/prisma";
import { ListCarsProps } from "./ListCars.types";
import Image from "next/image";
import { Fuel, Gauge, Gem, Heart, Users2, Wrench } from "lucide-react";
import { ModalAddReservation } from "@/components/shared/ModalAddReservation";
import { useLovedCars } from "@/hooks/use-loved-cars";

export function ListCars(props: ListCarsProps) {
  const { cars } = props;
  const { addLoveItem, lovedItems, removeLovedItem } = useLovedCars();

  console.log(lovedItems);

  return (
    <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
      {cars.map((car: Car) => {
        const {
          name,
          priceDay,
          photo,
          cv,
          engine,
          id,
          people,
          transmission,
          type,
        } = car;

        const likedCar = lovedItems.some((item) => item.id === car.id);

        return (
          <div
            key={id}
            className="p-1 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300"
          >
            <Image
              src={photo}
              alt={name}
              width={400}
              height={600}
              className="w-full object-cover rounded-lg"
            />
            <div className="p-3">
              <div className="flex flex-col mb-3 gap-x-4">
                <p className="text-xl min-h-16 lg:min-h-fit">{name}</p>
                <p>{priceDay}$ /day</p>
              </div>
              <p className="flex items-center">
                <Gem className="w-4 h-4 mr-2" strokeWidth={1} />
                {type}
              </p>
              <p className="flex items-center">
                <Wrench className="w-4 h-4 mr-2" strokeWidth={1} />
                {transmission}
              </p>
              <p className="flex items-center">
                <Users2 className="w-4 h-4 mr-2" strokeWidth={1} />
                {people}
              </p>
              <p className="flex items-center">
                <Fuel className="w-4 h-4 mr-2" strokeWidth={1} />
                {engine}
              </p>
              <p className="flex items-center">
                <Gauge className="w-4 h-4 mr-2" strokeWidth={1} />
                {cv}
              </p>

              <div className="flex items-center justify-center gap-x-3">
                <ModalAddReservation car={car} />
                <Heart
                  className={`mt-2 cursor-pointer hover:text-red-500 ${
                    likedCar && "fill-red-500"
                  }`}
                  onClick={
                    likedCar
                      ? () => removeLovedItem(car.id)
                      : () => addLoveItem(car)
                  }
                />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
