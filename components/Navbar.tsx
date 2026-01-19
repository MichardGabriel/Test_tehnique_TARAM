"use client";
import { useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import { RxCalendar } from "react-icons/rx";
import { HiPhone } from "react-icons/hi2";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("Accueil");

  const rdvText = "Prendre RDV";
  const phoneNumber = "+261 34 44 158 41";
  const menuItems = ["Accueil", "Offres", "Projets", "Guides"];

  return (
    <>
      {/* ================= NAVBAR ================= */}
      <header className="fixed top-0 w-full z-50 bg-green shadow-md">
        <div className="flex items-center justify-between px-6 py-2 max-w-7xl mx-auto relative">

          {/* 🔹 Hamburger (mobile gauche) */}
          <button
            className="md:hidden text-black text-2xl"
            onClick={() => setOpen(true)}
          >
            <FiMenu />
          </button>

          {/* 🔹 Logo centré */}
          <div className="text-black font-bold text-3xl absolute left-1/2 -translate-x-1/2 md:static md:translate-x-0">
            LOGO
          </div>

          {/* 🔹 Calendrier (mobile droite) */}
          <button className="md:hidden bg-black text-white p-2 rounded-lg">
            <RxCalendar className="text-2xl" />
          </button>

          {/* ================= DESKTOP (INCHANGÉ) ================= */}
          <nav className="hidden md:flex flex-1 font-bold items-center justify-center gap-6 text-black">
            {menuItems.map((item) => (
              <a
                key={item}
                href="#"
                onClick={() => setActive(item)}
                className={`relative px-1 py-2 transition-all ${
                  active === item
                    ? "border-b-2 border-black"
                    : "hover:text-white"
                }`}
              >
                {item}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-6">
            <button className="flex items-center gap-2 bg-black text-white rounded-xl px-10 py-2.5 transition hover:scale-105 shrink-0">
              <RxCalendar className="text-2xl" />
              <span className="font-extrabold text-2xl sm:text-xl whitespace-nowrap">{rdvText}</span>
            </button>

            <button
              type="button"
              className="group flex items-center justify-center bg-black text-white rounded-xl h-13  px-4 transition-all duration-500 ease-in-out hover:gap-3"
            >
              <HiPhone className="text-2xl shrink-0" />
              <span className="max-w-0 text-2xl opacity-0 overflow-hidden whitespace-nowrap transition-all duration-500 ease-in-out group-hover:max-w-50
               group-hover:opacity-100 font-extrabold">
                {phoneNumber}
              </span>
            </button>
          </div>
        </div>
      </header>
      {/* ================= MOBILE MENU ================= */}
      <div
        className={`fixed inset-0 bg-green z-50 flex flex-col px-6 py-6 transition-transform duration-300 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Top */}
        <div className="flex items-center justify-between">
          <div className="text-black font-bold text-2xl">LOGO</div>
          <button
            className="text-black text-3xl"
            onClick={() => setOpen(false)}
          >
            <FiX />
          </button>
        </div>
        {/* Menu mobile */}
        <nav className="flex flex-col gap-4 mt-16 text-xl font-medium tracking-wide">
          {menuItems.map((item) => (
            <button
              key={item}
              onClick={() => {
                setActive(item);
                setOpen(false);
              }}
              className={`w-full text-left px-6 py-4 rounded-xl transition ${
                active === item
                  ? "bg-black text-white"
                  : "text-black hover:bg-black/10"
              }`}
            >
              {item}
            </button>
          ))}
        </nav>
        {/* Boutons bas mobile */}
        <div className="mt-auto flex flex-col gap-4 pb-4">
          {/* Prendre RDV */}
          <button className="w-full flex items-center justify-center gap-3 bg-black text-white py-4 rounded-xl font-semibold text-lg">
            <RxCalendar />
            {rdvText}
          </button>

          {/* Téléphone */}
          <button className="w-full flex items-center justify-center gap-3 border-2 border-black text-black py-4 rounded-xl font-semibold text-lg">
            <HiPhone />
            {phoneNumber}
          </button>
        </div>
      </div>
    </>
  );
}
