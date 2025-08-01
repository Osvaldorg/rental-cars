"use client";
import { Button } from "@/components/ui/button";
import { Fuel, Gauge, Gem, Trash, Upload, Users, Wrench } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";

import { CardCarProps } from "./CardCar.types";
import { ButtonEditCar } from "./ButtonEditCar";
import { toast } from "sonner";
import axios from "axios";

export function CardCar(props: CardCarProps) {
  const { car } = props;
  const router = useRouter();

  const deleteCar = async () => {
    try {
      await axios.delete(`/api/car/${car.id}`);
      toast.success("Car deleted successfully!", {
        description: "The car has been removed from your list.",
      });
      router.refresh();
    } catch (error) {
      toast.error("Failed to delete car", {
        description: "There was an error deleting the car. Please try again.",
        action: {
          label: "Undo",
          onClick: () => console.log(error),
        },
      });
    }
  };

  const handlerPublishCar =async (publish: boolean) => {
    try {
      await axios.patch(`/api/car/${car.id}`, {isPublish: publish});
      if (publish) {
        toast.success("Car published successfully!", {
          description: "The car is now available for booking.",
        });
      }else {
        toast.success("Car unpublished successfully!", {
          description: "The car is no longer available for booking.",
        });
      }
      router.refresh();
      
    } catch (error) {
      toast.error("Failed to update car status", {
        description: "There was an error updating the car status. Please try again.",
        action: {
          label: "Undo",
          onClick: () => console.log(error),
        },
      });
    }
  };

  return (
    <div className="relative p-1 bg-white rounded-lg shadow-md hover:shadow-lg ">
      <Image
        src={car.photo}
        alt={car.name}
        width={400}
        height={600}
        className="rounded-lg"
      />
      {car.isPublish ? (
        <p className="absolute top-0 right-0 w-full p-1 text-center text-white bg-green-700 rounded-t-lg">
          Published
        </p>
      ) : (
        <p className="absolute top-0 left-0 right-0 w-full p-1 text-center text-white bg-red-300 rounded-t-lg">
          Not Published
        </p>
      )}
      <div className="relative p-3">
        <div className="flex flex-col mb-3 gap-x-4">
          <p className="text-xl min-h-16 lg:min-h-fit">{car.name}</p>
          <p className="text-sm text-gray-500">{car.priceDay}$ /day</p>
        </div>

        <div className="grid md:grid-cols-2 gap-x-4 gap-y-1.5">
          <p className="flex items-center">
            <Gem className="w-4 h-4 mr-2" strokeWidth={1} />
            {car.type}
          </p>

          <p className="flex items-center">
            <Wrench className="w-4 h-4 mr-2" strokeWidth={1} />
            {car.transmission}
          </p>

          <p className="flex items-center">
            <Users className="w-4 h-4 mr-2" strokeWidth={1} />
            {car.people}
          </p>

          <p className="flex items-center">
            <Fuel className="w-4 h-4 mr-2" strokeWidth={1} />
            {car.engine}
          </p>

          <p className="flex items-center">
            <Gauge className="w-4 h-4 mr-2" strokeWidth={1} />
            {car.cv} CV
          </p>
        </div>

        <div className="flex items-center justify-between mt-4 gap-x-4">
          <Button variant="outline" onClick={deleteCar}>
            Delete
            <Trash className="w-4 h-4 ml-2" />
          </Button>

          <ButtonEditCar carData={car} />
        </div>

        {car.isPublish ? (
          <Button
            className="w-full mt-4"
            variant="outline"
            onClick={() => handlerPublishCar(false)}
          >
            Unpublish
            <Upload className="w-4 h-4 ml-2" />
          </Button>
        ) : (
          <Button
            className="w-full mt-4"
            onClick={() => handlerPublishCar(true)}
          >
            Publish
            <Upload className="w-4 h-4 ml-2" />
          </Button>
        )}
      </div>
    </div>
  );
}
