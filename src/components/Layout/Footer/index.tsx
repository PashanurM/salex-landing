'use client';

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FaInstagram, FaLinkedin, FaFacebook } from "react-icons/fa";

const Footer = () => {
  const router = useRouter();

  return (
    <div className="relative mt-20">
      {/* Glass Card Section */}
      <div className="relative z-20 -top-10 md:-top-20">
        <div className="flex p-4 justify-center md:container md:max-w-334 md:mx-auto">
          <div
            className="md:px-57.5 md:py-50 p-10 text-[#3D246A] border border-white/30 w-full
                     shadow-[0_4px_30px_rgba(0,0,0,0.1)] bg-linear-to-r from-white/20 to-white/10 
                     dark:from-gray-900/20 dark:to-gray-800/20 backdrop-blur-[15px] backdrop-saturate-150 
                     rounded-[20px] relative"
            style={{ overflow: "visible" }}>
            
            {/* Floating Selnaz Image */}
            <div className="absolute -top-28 right-0 z-30">
              <Image
                src="https://res.cloudinary.com/duy7rcf4m/image/upload/v1755548473/WhatsApp_Image_2025-07-13_at_20.30.25-Photoroom-Photoroom_2_xatsh1.png"
                alt="Selnaz"
                width={120}
                height={120}
                className="w-[120.62px] h-auto"
              />
            </div>
            
            {/* Glass Card Content */}
            <div className="flex flex-col items-center text-center relative z-10">
              <h2 className="font-montserrat font-semibold md:text-[40px] text-[22px] dark:text-[#E1DCE6] md:w-211.25 md:leading-[100%] text-xl">
                Sən də{" "}
                <span className="font-bold dark:text-[#E1DCE6] text-[#5B2E91]">
                  Selnaz
                </span>{" "}
                ilə canlı satışın rəqəmsal gücünü hiss etməyə hazırsan?
              </h2>
              <h2 className="font-openSans mt-2 text-base font-normal dark:text-[#E1DCE6] md:text-[18px]">
                AI ilə satışları avtomatlaşdır, amma insan toxunuşunu itirmə.
              </h2>
              <div className="font-montserrat mt-4 md:flex items-center gap-2">
                <h2 className="font-semibold text-lg dark:text-[#E1DCE6]">
                  Satışlarını Artırmağa
                </h2>
                <a
                  className="bg-[#3D246A] block w-fit mx-auto py-3 px-6 dark:bg-[#E1DCE6] dark:text-[#3D246A] 
                           cursor-pointer rounded-3xl text-white text-base font-semibold 
                           hover:bg-[#5B2E91] transition-colors duration-300"
                  href="https://docs.google.com/forms/u/0/d/1EusUYjYDL-9nf-LYiI2g_TlpM5ZyZEGwSfRaJXwejq8/viewform?edit_requested=true"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Başla
                </a>
              </div>
            </div>
            
            {/* Enhanced Glass Effect Background */}
            <div className="absolute inset-0 rounded-[20px] bg-linear-to-br from-purple-500/5 via-transparent to-blue-500/5"></div>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="bg-[#3D246A] md:px-13 p-4 openSans w-full pt-30 md:pt-35 relative z-0">
        
        {/* Mobile Logo */}
        <div className="md:hidden block">
          <Image
            src="/images/Footer-logo.svg"
            alt="Footer Logo"
            width={150}
            height={50}
          />
        </div>
        
        {/* Footer Grid Layout */}
        <div className="mt-10 flex md:grid md:grid-cols-4 md:container md:max-w-341.5 md:mx-auto justify-between md:justify-start">
          
          {/* Desktop Logo */}
          <div className="hidden md:block">
            <Image
              src="/images/Footer-logo.svg"
              alt="Footer Logo"
              width={150}
              height={50}
            />
          </div>
          
          {/* Footer Links Section */}
          <div className="md:flex gap-9.75 md:justify-between md:w-200">
            
            {/* Quick Menu */}
            <div>
              <div className="text-white mb-4">
                <h2 className="font-extrabold text-base dark:text-[#E1DCE6]">
                  Sürətli Menü
                </h2>
              </div>
              <div className="text-white">
                <button 
                  onClick={() => router.push('/')}
                  className="font-thin text-base dark:text-[#E1DCE6] block hover:text-purple-200 transition-colors cursor-pointer"
                >
                  Ana Səhifə
                </button>
                <button 
                  onClick={() => router.push('/about')}
                  className="font-thin text-base dark:text-[#E1DCE6] block hover:text-purple-200 transition-colors cursor-pointer"
                >
                  Haqqımızda
                </button>
                <button 
                  onClick={() => router.push('/solutions')}
                  className="font-thin text-base dark:text-[#E1DCE6] block hover:text-purple-200 transition-colors cursor-pointer"
                >
                  Həll Yolları
                </button>
                <button 
                  onClick={() => router.push('/suggestions')}
                  className="font-thin text-base dark:text-[#E1DCE6] block hover:text-purple-200 transition-colors cursor-pointer"
                >
                  Təkliflər
                </button>
                <button 
                  onClick={() => router.push('/contact')}
                  className="font-thin text-base dark:text-[#E1DCE6] block hover:text-purple-200 transition-colors cursor-pointer"
                >
                  Əlaqə
                </button>
              </div>
            </div>
            
            {/* Contact & Information Section */}
            <div className="md:flex md:gap-[213.38px]">
              
              {/* Social Media */}
              <div>
                <div className="mb-4">
                  <h2 className="font-extrabold text-base text-white dark:text-[#E1DCE6]">
                    Əlaqə və Sosial media
                  </h2>
                </div>
                <div className="flex flex-col gap-2">
                  <div className="flex gap-1.5 items-center">
                    <FaInstagram className="text-[#E1DCE6] w-6 h-6" />
                    <p className="font-thin text-base dark:text-[#E1DCE6] text-[#E1DCE6]">
                      @salex.az
                    </p>
                  </div>
                  <div className="flex gap-1.5 items-center">
                    <FaLinkedin className="text-[#E1DCE6] w-6 h-6" />
                    <p className="font-thin text-base dark:text-[#E1DCE6] text-[#E1DCE6]">
                      @salex
                    </p>
                  </div>
                  <div className="flex gap-1.5 items-center">
                    <FaFacebook className="text-[#E1DCE6] w-6 h-6" />
                    <p className="font-thin text-base dark:text-[#E1DCE6] text-[#E1DCE6]">
                      @salex.az
                    </p>
                  </div>
                </div>
              </div>
              
              {/* Information Links */}
              <div className="mt-5.5 md:mt-0">
                <div>
                  <h2 className="font-extrabold text-base dark:text-[#E1DCE6] mb-4 text-white">
                    Məlumat
                  </h2>
                </div>
                <div>
                  <button 
                    onClick={() => router.push('/privacy')}
                    className="font-thin text-base dark:text-[#E1DCE6] text-white block hover:text-purple-200 transition-colors cursor-pointer"
                  >
                    Məxfilik Siyasəti
                  </button>
                  <button 
                    onClick={() => router.push('/terms')}
                    className="font-thin text-base dark:text-[#E1DCE6] text-white block hover:text-purple-200 transition-colors cursor-pointer"
                  >
                    İstifadə Şərtləri
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Copyright Section */}
        <div className="md:container md:max-w-341.5 md:mx-auto mt-10 pt-6 border-t border-white/20">
          <p className="text-white/70 text-center font-thin text-sm dark:text-[#E1DCE6]/70">
            © {new Date().getFullYear()} Selnaz. Bütün hüquqlar qorunur.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Footer;