'use client';

import { motion, AnimatePresence } from "framer-motion";
import { glassButtonMessages, GlassButtonMessages as ImportedGlassButtonMessages } from "../../../lib/data/glassButtonData";

interface GlassButtonProps {
  isChatOpen: boolean;
  handleCtaClick: (text: string) => void;
  type?: "home" | "about" | "suggestions" | "solutions" | "contact";
}

// Remove the local interface and use the imported one
// Or update it to match exactly
type GlassButtonMessageType = {
  text: string;
  fontClass: string;
};

const GlassButton = ({ isChatOpen, handleCtaClick, type = "home" }: GlassButtonProps) => {
  const isAbout = type === "about";
  const isSuggestions = type === "suggestions";
  const isSolutions = type === "solutions";
  const isContact = type === "contact";
  const isHome = type === "home";

  // Home page üçün styling
  const homePageClass = "w-[290px] md:w-fit openSans mt-[10px] md:mt-[32px] border-2 border-white bg-transparent backdrop-blur-md shadow-md rounded-[20px] md:rounded-[32px] p-[12px] md:p-0 absolute right-[50px] md:right-[330px] z-90";

  // Solutions page üçün styling (xüsusi width və mt)
  const solutionsPageClass = "w-[290px] md:w-[530px] openSans md:mt-[0px] mt-[10px] dark:border-none/20 md:p-0 md:rounded-[24px] bg-white/10 backdrop-blur-md shadow-md rounded-[20px] p-[12px] absolute right-[20px] md:right-[150px] z-10";

  // Contact page üçün styling (xüsusi ml)
  const contactPageClass = "w-[290px] md:w-[477px] openSans md:mt-[0px] mt-[10px] border border-white/20 bg-white/10 backdrop-blur-md shadow-md rounded-[20px] md:rounded-[24px] p-[12px] md:p-0 absolute right-[28px] md:right-[90px] z-10";

  // About page üçün styling
  const aboutPageClass = "md:w-[387px] openSans border md:p-0 md:rounded-[24px] border-white/20 bg-white/10 backdrop-blur-md shadow-md rounded-[20px] p-[12px] absolute top-0 mx-[40px] md:mt-[10px] md:right-[150px] z-10";

  // Suggestions page üçün styling
  const suggestionsPageClass = "w-[290px] md:w-[540px] openSans md:mt-[0px] mt-[10px] border md:p-0 md:rounded-[24px] border-white/20 bg-white/10 backdrop-blur-md shadow-md rounded-[20px] mx-[40px] p-[12px] absolute md:right-[80px] z-10";

  // Hansı class istifadə olunacaq
  const getClassName = () => {
    if (isHome) return homePageClass;
    if (isSolutions) return solutionsPageClass;
    if (isContact) return contactPageClass;
    if (isAbout) return aboutPageClass;
    if (isSuggestions) return suggestionsPageClass;
    return homePageClass; // default
  };

  return (
    <div>
      <AnimatePresence>
        {!isChatOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className={getClassName()}
            data-aos="zoom-out-down"
            data-aos-delay="500">
            <div className={`flex flex-col items-start overflow-hidden ${isAbout || isSuggestions || isSolutions || isContact ? "gap-3.5 md:p-6" : "gap-2 md:px-6 md:py-6"}`}>
              {isHome ? (
                <>
                  <div
                    className="flex items-center italic w-fit h-fit bg-[#D2B0FE] px-2 py-1.5 gap-2.5 rounded-tl-xl rounded-tr-xl rounded-br-xl"
                    data-aos="fade-up"
                    data-aos-delay="300">
                    <span className="text-[12px] md:text-xl font-normal italic leading-[140%]">
                      Salam mən Selnazam
                    </span>
                  </div>

                  <div
                    className="flex items-center w-fit md:w-107.25 md:h-17 h-fit bg-[#D2B0FE] px-2 py-1.5 gap-2.5 rounded-tl-xl rounded-tr-xl rounded-br-xl rounded-b"
                    data-aos="fade-up"
                    data-aos-delay="500">
                    <span className="text-[12px] md:text-xl font-normal italic leading-[140%]">
                      Şirkətlər mənimlə satışlarını 30% artırır,sən də{" "}
                      <br className="hidden md:inline" />
                      artırmaq istəyərsən? 🤩
                    </span>
                  </div>

                  <div
                    className="flex w-full gap-2 mt-2"
                    data-aos="fade-up"
                    data-aos-delay="700">
                    <button
                      onClick={() => handleCtaClick("Bəli, istərdim! 😄")}
                      className="w-fit bg-[#3D246A] md:bg-[#3D246A] md:text-white text-[10px] md:text-[14px] openSans text-white rounded-full px-3 py-1.5 md:py-3 md:px-7.5 hover:opacity-80 transition-opacity">
                      Bəli, istərdim! 😄
                    </button>
                    <button
                      onClick={() => handleCtaClick("Bəli, çox istərdim! 😄")}
                      className="w-fit md:bg-[#3D246A] bg-[#3D246A] md:text-white text-[10px] md:text-[14px] openSans text-white rounded-full px-3 py-1.5 md:py-3 md:px-7.5 hover:opacity-80 transition-opacity">
                      Bəli, çox istərdim! 😄
                    </button>
                  </div>
                </>
              ) : (
                // Digər səhifələr üçün data-dan map ilə render
                // TypeScript knows type is not "home" here, so we can safely cast
                Object.entries(glassButtonMessages)
                  .filter(([key]) => key === type)
                  .map(([key, message]) => (
                    <div
                      key={key}
                      className="flex items-center openSans w-fit h-fit px-2 gap-2.5">
                      <h2 className={`text-[14px] text-[#3D246A] dark:text-[#E1DCE6] md:text-xl ${message.fontClass} leading-[140%]`}>
                        {message.text}
                      </h2>
                    </div>
                  ))
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default GlassButton;