'use client';

import React, { useState, useEffect } from "react";
import { RxHamburgerMenu } from "react-icons/rx";
import { GoChevronDown } from "react-icons/go";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import Image from "next/image";
import { useTheme } from "../../ThemeProvider";
import { navLinks } from "../../../lib/data/navdata";

const Header = () => {
  const [isAtTop, setIsAtTop] = useState(true);
  const [collapsed, setCollapsed] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState("AZ");
  const { theme, toggleTheme } = useTheme();
  const pathname = usePathname();
  const router = useRouter();

  const languages = ["AZ", "EN", "RU"];

  useEffect(() => {
    const handleScroll = () => {
      setIsAtTop(window.scrollY <= 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className={`back sticky z-50 p-4 pt-0 my-container openSans transition-all duration-300 ${
        isAtTop ? "top-4" : "top-0"
      }`}>
      <div className="relative">
        <div
          className={`transition-all duration-500 
          border-2 border-white/50 shadow-[0_4px_30px_rgba(0,0,0,0.1)] 
          bg-[#E1DCE6]/30 dark:bg-black/20
          bg-linear-to-r from-white/20 via-white/10 to-white/20 
          backdrop-blur-[20px] backdrop-saturate-150
          rounded-xl overflow-hidden
          ${collapsed ? "max-w-62.25" : "max-w-full"}`}
          style={{ width: collapsed ? "249px" : "100%" }}>
          <div className="flex items-center justify-between p-4.5 md:py-12 md:px-10 h-21.5">
            {/* Logo */}
            <Link
              href="/"
              className={`transition-opacity duration-300 ease-in-out ${
                collapsed ? "opacity-0" : "opacity-100"
              }`}
              style={{
                pointerEvents: collapsed ? "none" : "auto",
                position: "relative",
                zIndex: 9999,
              }}>
              <Image
                className="w-25 md:w-31.25"
                src={
                  theme === "dark"
                    ? "https://res.cloudinary.com/duy7rcf4m/image/upload/v1754899482/Footer-logo_j56opi.svg"
                    : "https://res.cloudinary.com/duy7rcf4m/image/upload/v1755547004/Frame_7207_dkdnys.png"
                }
                alt="Headerlogo"
                width={125}
                height={50}
              />
            </Link>

            {/* Desktop menu */}
            <nav
              className={`hidden lg:flex items-center dark:text-[#E1DCE6] montserrat justify-center gap-12 flex-1 text-[#5B2E91] font-normal text-lg transition-opacity duration-300 ${
                collapsed ? "opacity-0 pointer-events-none" : "opacity-100"
              }`}>
              {navLinks.map((link) => {
                const isActive = pathname === link.path;
                return (
                  <Link
                    key={link.id}
                    href={link.path}
                    data-text={link.label}
                    className={`nav-link cursor-pointer transition-all duration-300 ${
                      isActive ? "active" : ""
                    }`}>
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            {/* Sağ düymələr */}
            <div className="flex items-center gap-4 lg:gap-6">
              {/* Mobil görünüş */}
              <div className="flex items-center gap-2 lg:hidden">
                <button
                  className="bg-[#3D246A] dark:bg-[#E1DCE6] font-semibold text-base montserrat dark:text-[#3D246A] text-white md:px-6 px-4 py-2 rounded-3xl whitespace-nowrap"
                  onClick={() =>
                    window.open(
                      "https://docs.google.com/forms/d/1EusUYjYDL-9nf-LYiI2g_TlpM5ZyZEGwSfRaJXwejq8/edit",
                      "_blank"
                    )
                  }>
                  Qeydiyyat
                </button>

                <div
                  className="flex dark:text-[#E1DCE6] items-center gap-2 cursor-pointer select-none"
                  onClick={() => setCollapsed(!collapsed)}>
                  <GoChevronDown
                    size={20}
                    className={`text-[#3D246A] transition-transform duration-300 hidden md:block ${
                      collapsed ? "rotate-180" : "rotate-0"
                    }`}
                  />
                  <RxHamburgerMenu className="text-3xl dark:text-[#E1DCE6] text-[#3D246A] font-extrabold" />
                </div>
              </div>

              {/* Desktop görünüş */}
              <div className="hidden dark:text-[#E1DCE6] lg:flex items-center gap-1 cursor-pointer text-[#3D246A] font-semibold select-none">
                <button
                  onClick={toggleTheme}
                  className="flex items-center gap-2 p-1 rounded-full shadow-md border-4
                 border-[#5B2E91] text-black 
                 dark:from-gray-800 dark:border-[#D3AEFF] dark:text-white
                 hover:from-gray-300 hover:to-gray-400 
                   transition-all duration-300">
                  <Image
                    src={theme === "dark" ? "/Moon.svg" : "/Sun.svg"}
                    alt={theme === "dark" ? "Moon" : "Sun"}
                    width={32}
                    height={32}
                    className="w-8 h-8"
                  />
                </button>
              </div>
              
              <button
                onClick={() =>
                  window.open(
                    "https://docs.google.com/forms/d/1EusUYjYDL-9nf-LYiI2g_TlpM5ZyZEGwSfRaJXwejq8/edit",
                    "_blank"
                  )
                }
                className="hidden dark:bg-[#E1DCE6] dark:text-[#3D246A] lg:block bg-[#3D246A] font-semibold text-base montserrat text-white px-6 py-3 rounded-3xl">
                Qeydiyyat
              </button>
            </div>
          </div>

          {/* Alt menyu: mobilda collapsed olarkən görünür */}
          <div
            className={`lg:hidden dark:text-[#E1DCE6] w-full overflow-hidden transition-all duration-500 ease-in-out 
            text-[#3D246A] font-medium montserrat flex flex-col
            ${collapsed ? "max-h-96 opacity-100 p-4" : "max-h-0 opacity-0 p-0"}`}
            style={{ 
              pointerEvents: collapsed ? "auto" : "none"
            }}>
            {collapsed && navLinks.map((link, index) => {
              const isActive = pathname === link.path;
              return (
                <Link
                  key={link.id}
                  href={link.path}
                  data-text={link.label}
                  className={`nav-link block w-full pl-0 px-4 rounded-lg transition-all duration-200 ${
                    index < navLinks.length - 1 ? "mb-1" : ""
                  } hover:bg-white/20 hover:underline cursor-pointer ${
                    isActive ? "active font-bold bg-white/10" : ""
                  }`}
                  onClick={() => setCollapsed(false)}>
                  {link.label}
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;