import React from "react";
import Image from "next/image";

const HomeSvg = () => {
  return (
    <div className="relative hidden md:block w-full z-1 mb-62.5 md:container md:mx-auto md:max-w-334">
      {/* SVG sağ aşağı küncdə */}
      <div className="absolute right-30 -bottom-63.75 z-1 w-276.5">
        <Image
          src="https://res.cloudinary.com/duy7rcf4m/image/upload/v1754899485/homeEffect_ceebcl.svg"
          alt="HomeSvgEffect"
          width={1106}
          height={400} // Adjust based on actual aspect ratio
          className="w-full h-auto"
        />
      </div>
    </div>
  );
};

export default HomeSvg;