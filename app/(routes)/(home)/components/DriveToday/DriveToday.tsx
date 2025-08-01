import { Reveal } from "@/components/shared/Reveal";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";

export function DriveToday() {
  return (
    <div className="p-4 sm:p-6 lg:pr-28 lg:my-32 max-w-7xl mx-auto">
      <div className="bg-[url('/images/background-2.jpg')] bg-center bg-no-repeat bg-cover rounded-xl p-4 sm:p-6 lg:p-32 relative">
        <div className="flex flex-col lg:flex-row gap-x-6 items-center">
          <div className="w-full lg:w-auto">
            <h3 className="text-2xl sm:text-4xl text-white">Drive your Dream Car Today</h3>
            <p className="text-white text-base sm:text-xl my-5 mr-2">
              Register now and explore the world of premium togheter.
            </p>
            <Link href="/sign-in">
              <Button variant="outline" size="lg">
                Register here
              </Button>
            </Link>
          </div>
          <Reveal
            className="
              mt-8
              lg:mt-0
              w-full
              flex
              justify-center
              items-center
              relative
              lg:absolute
              lg:-right-32
              top-5
              lg:w-auto
            "
            position="bottom"
          >
            <Image
              src="/images/audiii.png"
              alt="Car Drive"
              width={400}
              height={180}
              className="w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-none"
              style={{ height: "auto" }}
              priority
            />
          </Reveal>
        </div>
      </div>
    </div>
  );
}