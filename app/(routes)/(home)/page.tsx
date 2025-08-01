import { Navbar } from "@/components/shared/Navbar";
import { FirstBlock } from "./components/FirstBlock";
import { SliderBrands } from "./components/FirstBlock/SliderBrands";
import { Features } from "./components/FirstBlock/Features";
import { OurFleet } from "./components/OurFleet";
import { DriveToday } from "./components/DriveToday";
import { Footer } from "@/components/shared/Footer";

export default function Home() {
  return (
    <div>
      <Navbar/>
      <FirstBlock/>
      <SliderBrands/>
      <Features/>
      <OurFleet/>
      <DriveToday/>
      <Footer/>
    </div>
    
  );
}
