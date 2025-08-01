import {create} from 'zustand'
import {persist, createJSONStorage} from 'zustand/middleware'
import { Car } from "@/lib/generated/prisma";
import { toast } from 'sonner';

interface UseLovedCarsType {
    lovedItems: Car[],
    addLoveItem: (data: Car) => void,
    removeLovedItem: (id: string) => void,
}

export const useLovedCars =create(
    persist<UseLovedCarsType>(
        (set, get) =>({
            lovedItems: [],
            addLoveItem: (data:Car) =>{
                const currentLovedItems = get().lovedItems;
                const existingItem = currentLovedItems.find((item) => item.id === data.id)
            

            if(existingItem) {
                return toast.warning(
                    "The car already exist in the list"
                );
            }

            set({
                lovedItems: [...get().lovedItems, data]
            })

            toast.success(
                "Car added at your list"
            )
        },

        removeLovedItem: (id: string) => {
            set ({
                lovedItems: [...get().lovedItems.filter((item) => item.id !== id)]
            })
            toast.success(
                "Car removed from the list correctly "
            )
        }
    }),
    {
        name: "loved-products-storage",
        storage: createJSONStorage(()=> localStorage)

    }
    )
)