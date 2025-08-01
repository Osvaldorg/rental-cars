import { Button } from "@/components/ui/button";
import { db } from "@/lib/db";
import { auth } from "@clerk/nextjs/server"
import Link from "next/link";
import { redirect } from "next/navigation"
import { TableReserves } from "./components";

export default async function Pagereserves() {
    const {userId} = await auth();

    if(!userId){
        return redirect("/");
    }

    const orders = await db.order.findMany({
        where: {
            userId: userId,
        },
        orderBy: {
            createdAt: "desc",
        },
    });

  return (
    <div>
        <h1 className="mb-4 text-3xl">Reserves Page</h1>
        {orders.length === 0 ? (
            <div className = "flex flex-col justify-center gap-4 items-center">
                <h2 className="text-lg"> You dont have any reserve</h2>
                <p>Do your reservations in the page of cars</p>
                <Link href="/cars">
                    <Button>List of cars</Button>
                </Link>
            </div>
        
        ) : (
            <TableReserves orders = {orders}/>
        )}
    </div>
  )
}
