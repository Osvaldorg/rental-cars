import { Navbar } from "@/components/shared/Navbar";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function pageOrderError() {
  return (
    <div>
        <Navbar/>
        <div className="p-6 mx-auto max-w-7xl">
            <div className="flex flex-col items-center justify-center gap-4 text-center">
                <h2 className="text-2xl">Oops! Something went wrong.</h2>
                <p>Please try again later or contact support if the issue persists.</p>
                <Link href="/">
                    <Button>Back to home</Button>
                </Link>
            </div>
        </div>
    </div>
  )
}
