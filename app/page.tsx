
import { cn } from "@/lib/utils";
import { Poppins } from "next/font/google";
import Navbar from "./(protected)/_components/navbar";

const font = Poppins({
  subsets: ["latin"],
  weight:["600"] 
})

export default function Home() {
  return <div>
    <Navbar />
    <main className="flex h-screen flex-col items-center justify-center bg-[radial-gradient(ellipse_at_top,_#38bdf8,_#2563eb)]">
      <div className="space-y-6 text-center">
        <h1 className={cn(
          "text-6xl font-semibold text-white drop-shadow-md",
          font.className,
          )}>
          Auth
          </h1>
      <p className="text-white text-lg">A simple authentication service</p>
        </div> 
    </main>
  </div>
}
