import React from "react";
import Suggestions from "@/components/Suggestions";
import SelnazStart from "@/components/Suggestions/SelnazStart";
import SelnazSmart from "@/components/Suggestions/SelnazSmart";
import SelnazPro from "@/components/Suggestions/SelnazPro";

const SuggestionsPage = () => {
  return (
    <div className="mb-10">
      {/* <Suggestions /> */}
      <div className="flex flex-col items-center md:flex-row md:justify-center md:items-center md:gap-6">
        {/* <SelnazStart /> */}
        {/* <SelnazPro /> */}
        {/* <SelnazSmart /> */}
      </div>
    </div>
  );
};

export default SuggestionsPage;