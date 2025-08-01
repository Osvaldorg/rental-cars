import { ListLovedCars } from "./components/ListLovedCars";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

export default async function pageLovedCars() {
    const { userId } = await auth();

    if (!userId){
        return redirect("/");
    }
  return (
    <div>
        <h1 className="text-2xl">Cars that you like</h1>
        <ListLovedCars/>
    </div>
  );
}
