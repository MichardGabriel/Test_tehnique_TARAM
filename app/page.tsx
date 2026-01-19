import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
export default function Home() {
  return (
    <main
    className="min-h-screen bg-black flex items-center justify-center px-4 sm:px-6 lg:px-8">
      <Navbar/>
      <Hero/>
    </main>
  );
}
