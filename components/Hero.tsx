import Image from "next/image";
import { FaCalendarAlt, FaArrowDown } from "react-icons/fa";
import Logo_Bulle from "../public/2_Logo_Bulle.png";
import Pit from "@/components/PtitClick";

export default function Hero() {
  return (
    <section className="w-full max-w-5xl text-center mx-auto px-4 sm:px-6">
      
      {/* Badge */}
      <div
        className="relative inline-flex items-center gap-2
px-4 py-2 sm:py-3 md:px-10 md:py-5
rounded-full
border border-black/20
bg-white text-black font-semibold
shadow-[0_18px_48px_rgba(0,0,0,0.32),0_0_20px_rgba(113,221,174,0.4),0_0_40px_rgba(113,221,174,0.2)]
overflow-hidden sm:overflow-visible
mb-6 sm:mb-12"
      >
        <Image 
          src={Logo_Bulle}
          alt="Logo"
          width={50}
          height={56}
          priority
        />
       <span className="relative z-10 inline-block text-sm sm:text-xl sm:tracking-normal md:text-xl 
  font-extrabold tracking-wide leading-[3] text-black">

  <span className="relative z-10">
    CRÉER UN SITE WEB <span className="underline">VRAIMENT</span> UNIQUE
  </span>
  {/* Glow */}
  <span
    className="absolute inset-0 -z-10 
    bg-[radial-gradient(circle,rgba(74,222,128,0.45)_0%,transparent_70%)]
    blur-3xl"
  />
</span>
      </div>
      {/* Titre */}
      <h1
        className="text-5xl sm:text-xl md:text-2xl lg:text-5xl 
        font-bold text-white leading-snug sm:leading-tight tracking-tight max-w-3xl mx-auto "
      >
        Votre <span className="text-green">site</span> doit{" "}
        <span className="text-green">donner envie</span> de{" "}
        <span className="text-green">rester</span>, pas de{" "}
        <span className="relative inline-block text-green">
          revenir en arrière
          <span className="absolute left-0 top-1/2 w-full h-1.5  bg-black -translate-y-1/4"></span>
        </span>.
      </h1>
      {/* Description */}
      <p className="mt-4 sm:mt-6 text-sm sm:text-base text-grayText max-w-md sm:max-w-2xl mx-auto leading-relaxed">
        Design moderne, SEO solide, Suivi complet :
        <br className="hidden sm:block" />
        on construit un site qui retient vos visiteurs et vous apporte des résultats.
      </p>
     {/* Boutons */}
<div className="mt-10 sm:mt-12 flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center">
  
  {/* Bouton RDV + Pit */}
  <div className="relative w-[85%] max-w-75 sm:w-[320px]">
   <button
  className="w-full flex items-center justify-center gap-2 sm:gap-3
  text-black
  px-6 sm:px-8 py-3 sm:py-4
  rounded-xl font-bold text-base sm:text-lg
  shadow-lg transition-transform duration-300 hover:scale-105
  bg-green sm:bg-gradient-to-r sm:from-[#71DDAE] sm:to-[#2A9D7A]"
>
      <FaCalendarAlt className="text-lg sm:text-xl" />
      Prendre RDV
    </button>
      <Pit />
  </div>
  {/* Bouton projets */}
  <button
    className="w-[85%] max-w-75 sm:w-[320px]
    flex items-center justify-center gap-2 sm:gap-3
    border border-green bg-black text-green
    px-6 sm:px-8 py-3 sm:py-4
    rounded-xl font-bold text-base sm:text-lg
    cursor-pointer transition duration-300 hover:bg-gray-900 "
  >
    Découvrir nos projets
    <FaArrowDown className="text-green" />
  </button>
</div>
    </section>
  );
}
