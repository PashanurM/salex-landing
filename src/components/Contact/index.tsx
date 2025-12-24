'use client';

import React, { useState, useRef, useEffect, ChangeEvent, FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import AOS from "aos";
import "aos/dist/aos.css";
import Image from "next/image";
import RobotChat from "../Widgets/RobotChat";
import GlassButton from "../Selnaz/GlassButton";
import "./contact.css";
import useAnnounceStore from "../../stores/AnnounceStore";
import axios from "axios";
import { axoisPanelUrl } from "../../lib/api/axios";

// Define both interfaces
interface FormDataState {
  ad: string;
  soyad: string;
  email: string;
  mobil: string;
  mesaj: string;
}

// This matches what addAnnounce expects
interface AnnouncePayload {
  name: string;
  surname: string;
  email: string;
  phoneNumber: string;
  message: string;
}

const Contact = () => {
  const { addAnnounce, loading } = useAnnounceStore();
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [queuedMessage, setQueuedMessage] = useState<string | null>(null);
  const chatRef = useRef<HTMLDivElement>(null);

  const [formData, setFormData] = useState<FormDataState>({
    ad: "",
    soyad: "",
    email: "",
    mobil: "",
    mesaj: "",
  });

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [id]: value,
    }));
  };

  // Convert form data to announce payload
  const convertToAnnouncePayload = (formData: FormDataState): AnnouncePayload => {
    return {
      name: formData.ad,
      surname: formData.soyad,
      email: formData.email,
      phoneNumber: formData.mobil,
      message: formData.mesaj,
    };
  };

  // form submit
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (
      !formData.ad ||
      !formData.soyad ||
      !formData.email ||
      !formData.mobil ||
      !formData.mesaj
    ) {
      alert("Zəhmət olmasa bütün xanaları doldurun!");
      return;
    }

    const payload = convertToAnnouncePayload(formData);

    try {
      await axios.post(`${axoisPanelUrl}/panel/announce`, payload);
      await addAnnounce(payload); // Pass the converted payload, not formData
      alert("Mesajınız göndərildi ✅");
      setFormData({ ad: "", soyad: "", email: "", mobil: "", mesaj: "" }); // form reset
    } catch (error) {
      console.error("announce post error:", error);
      alert("Xəta baş verdi. Yenidən cəhd edin.");
    }
  };

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  const toggleChat = () => {
    setIsChatOpen((prev) => !prev);
  };

  const handleCtaClick = (text: string) => {
    setQueuedMessage(text);
    setIsChatOpen(true);
  };

  const handleChatClose = () => {
    setQueuedMessage(null);
    setIsChatOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (chatRef.current && !chatRef.current.contains(event.target as Node)) {
        handleChatClose();
      }
    };
    if (isChatOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isChatOpen]);

  return (
    <div className="md:px-13">
      <div className="w-full flex md:h-full mx-auto items-center justify-center relative">
        <div className="relative h-25 md:h-7.5 w-full md:mt-10 mt-4">
          <GlassButton
            isChatOpen={isChatOpen}
            handleCtaClick={handleCtaClick}
            type="contact"
          />
        </div>
        {/* Chat və şəkil - About komponentindəki kimi */}
        <div className={`
        fixed z-9999
        right-4 -top-15               
        md:right-30 md:top-17.5   
        md:bottom-auto
        transition-transform duration-300
        ${isChatOpen ? "translate-y-[-2%]" : "translate-y-[120%]"}`}>
          <motion.div
            className=" z-9999 right-12.5 md:right-15"
            initial={false}
            transition={{ duration: 0.4, ease: "easeInOut" }}>
            <div className="relative w-37.5 h-45">
              <div
                id="SelnazHugeContact"
                className={`hidden md:block pointer-events-none z-1000 cursor-auto absolute ${isChatOpen ? "-top-25" : "-top-25"}`}
                style={{ width: "220px", height: "auto", maxWidth: "none" }}
              >
                <Image
                  src="https://res.cloudinary.com/duy7rcf4m/image/upload/v1755507741/ChatGPT_Image_Jul_16_2025_07_12_28_PM-Photoroom-Photoroom-Photoroom_1_cynmor.png"
                  alt="Selnaz Huge"
                  width={220}
                  height={275} // Adjust based on aspect ratio
                  data-aos={!isChatOpen ? "fade-right" : undefined}
                  data-aos-delay="100"
                />
              </div>
              <AnimatePresence>
                {!isChatOpen && (
                  <motion.button
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ duration: 0.3 }}
                    onClick={toggleChat}
                    className="absolute top-30.75 md:-right-6 right-1.25 md:w-25 md:h-25 w-15 h-15 z-999 flex justify-center items-center rounded-full shadow-md hover:scale-105 transition-transform"
                    style={{ backgroundColor: "#5B2E91" }}
                    data-aos="fade-left"
                    data-aos-delay="250">
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      className="w-6 h-6 md:w-12.5 md:h-12.5">
                      <path
                        d="M20 2H4C2.9 2 2 2.9 2 4V22L6 18H20C21.1 18 22 17.1 22 16V4C22 2.9 21.1 2 20 2ZM20 16H5.17L4 17.17V4H20V16Z"
                        fill="white"
                      />
                      <circle cx="7" cy="9" r="1" fill="white" />
                      <circle cx="12" cy="9" r="1" fill="white" />
                      <circle cx="17" cy="9" r="1" fill="white" />
                    </svg>
                  </motion.button>
                )}
              </AnimatePresence>
              <div className="md:container md:mx-auto md:max-w-334 relative">
                <AnimatePresence>
                  {isChatOpen && (
                    <motion.div
                      ref={chatRef}
                      initial={{ opacity: 0, scale: 0.8, y: 20 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.8, y: 20 }}
                      transition={{ duration: 0.3, ease: "easeOut" }}
                      className="z-1001 absolute md:-right-10 md:top-30 top-57.5 right-0"
                      style={{
                        width: "320px",
                        height: "420px",
                        boxShadow: "0 4px 20px rgba(0,0,0,0.2)",
                        borderRadius: "16px",
                        backgroundColor: "white",
                        overflow: "hidden",
                        display: "flex",
                        flexDirection: "column",
                      }}>
                      <RobotChat
                        queuedMessage={queuedMessage}
                        onClose={handleChatClose}
                        onMessageSent={() => setQueuedMessage(null)}
                      />
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="relative w-32.5">
                  <div className={`z-9999 absolute left-10 ${isChatOpen ? "top-25.75" : "top-0"} block md:hidden cursor-auto pointer-events-none`}>
                    <Image
                      src="https://res.cloudinary.com/duy7rcf4m/image/upload/v1755523661/ChatGPT_Image_Jul_16_2025_07_12_28_PM-Photoroom-Photoroom-Photoroom_2_hvtbt5.png"
                      alt="Selnaz"
                      width={120}
                      height={150}
                      style={{ width: "120px", height: "auto" }}
                      data-aos={!isChatOpen ? "fade-right" : undefined}
                      data-aos-delay="100"
                    />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
      <div className="p-4 pt-0">
        <div className="flex items-start justify-start w-[256px]">
          <h2 className="text-[#3D246A] dark:text-[#E1DCE6] md:text-[30px] text-[26px] font-bold montserrat">
            Bizimlə Əlaqə
          </h2>
        </div>
      </div>
      <form className="p-4 openSans" onSubmit={handleSubmit}>
        <div className="md:flex md:gap-3">
          <div>
            <div className="relative w-full md:w-[476.5px] mt-6">
              <input
                type="text"
                id="ad"
                placeholder="Ad"
                value={formData.ad}
                onChange={handleChange}
                className="peer w-full px-5 py-4 text-[#3D246A] placeholder:text-[#3D246A] italic text-sm border border-white/20 bg-white/10 backdrop-blur-md shadow-md rounded-[20px] focus:outline-none"
              />
            </div>

            <div className="relative md:w-[476.5px] md:mt-3 w-full mt-6">
              <input
                type="text"
                id="soyad"
                placeholder="Soyad"
                value={formData.soyad}
                onChange={handleChange}
                className="w-full px-5 py-4 text-[#3D246A] italic text-sm border border-white/20 bg-white/10 backdrop-blur-md shadow-md rounded-[20px] focus:outline-none"
              />
            </div>

            <div className="relative md:w-[476.5px] md:mt-3 w-full mt-6">
              <input
                type="email"
                id="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                className="peer w-full px-5 py-4 text-[#3D246A] italic text-sm border border-white/20 bg-white/10 backdrop-blur-md shadow-md rounded-[20px] focus:outline-none"
              />
            </div>

            <div className="relative md:w-[476.5px] md:mt-3 w-full mt-6">
              <input
                type="tel"
                id="mobil"
                placeholder="Mobil Nömrə"
                value={formData.mobil}
                onChange={handleChange}
                className="peer w-full px-5 py-4 text-[#3D246A] italic text-sm border border-white/20 bg-white/10 backdrop-blur-md shadow-md rounded-[20px] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <div className="relative md:w-164.75 w-full mt-6">
              <textarea
                id="mesaj"
                placeholder="Mesaj"
                rows={6}
                value={formData.mesaj}
                onChange={handleChange}
                className="peer w-full md:h-62.5 px-5 py-2 text-[#3D246A] italic text-sm border border-white/20 bg-white/10 backdrop-blur-md shadow-md rounded-[20px] focus:outline-none resize-none"></textarea>
            </div>
          </div>
        </div>
        <div className="montserrat mt-4">
          <button
            type="submit"
            disabled={loading}
            className="bg-[#3D246A] md:w-27.5 md:px-6 dark:text-[#E1DCE6] md:py-3 md:text-base py-4 px-[140.5px] w-full rounded-3xl text-white text-xl font-semibold disabled:opacity-50">
            {loading ? "Göndərilir..." : "Göndər"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default Contact;