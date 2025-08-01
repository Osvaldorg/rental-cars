import { Navbar } from "@/components/shared/Navbar";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function orderConfirmationPage() {
  return (
    
    <div>
        <Navbar/>
        <div className= "p-6 mx-auto max-w-7xl">
            <div className="flex flex-col items-center justify-center gap-4 text-center">
                <h1 className="text-2xl">Thanks for your confident!</h1>
                <p>
                    Your order has been received. You will receive a confirmation email shortly.
                </p>
                <p>
                    You can visualize all your reservations in your account dashboard.
                </p>
                <Link href="/">
                    <Button>Back to Home</Button>
                </Link>
            </div>
        </div>
    </div>

  )
}
