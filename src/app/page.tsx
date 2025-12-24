import React from "react";
import SelnazMsg from "@/components/Home/SelnazMsg";
import SalexBanner from "@/components/Home/SalexBanner";
import SalexHero from "@/components/Home/SalexHero";
import SalexSection from "@/components/Home/SalexSection";
import SelnazMain from "@/components/Home/SelnazMain";
import Integrations from "@/components/Home/Integrations";
import SalexCRM from "@/components/Home/SalexCRM";
import SalexAnalytics from "@/components/Home/SalexAnalytics";
import HomeSvg from "@/components/Home/HomeSvg";

const Home = () => {
  return (
    <div style={{ overflowX: "hidden" }}>
      <SelnazMsg />
      <SalexBanner />
      <HomeSvg />
      <SalexHero />
      <SalexSection />
      <SelnazMain />
      {/* <SalexCRM /> */}
      <br /> <br />
      {/* <SalexAnalytics /> */}
      {/* <Integrations /> */}
    </div>
  );
};

export default Home;