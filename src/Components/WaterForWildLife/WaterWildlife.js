import React from "react";
import { FaPaw } from "react-icons/fa";
import DepartmentShell from "../shared/DepartmentShell";
import WaterWildLifeHistory from "./WaterWildLifeHistory";
import firstImage from "../../Assets/homeImages/firstImage.jpg";
import video from "../../Assets/waterForWild/videos/water.mp4";

const WaterWildlife = () => {
  return (
    <DepartmentShell
      theme="amber"
      badge="Wildlife & Animal Care"
      icon={<FaPaw />}
      title="Water for Wildlife"
      subtitle="Installing drinking water pots and hydration stations to protect birds, stray animals, and wildlife during harsh summers."
      bannerImage={firstImage}
      activeRoute="/waterwildlife"
      videoSrc={video}
      videoBadge="In Action"
      videoTitle="Protecting Lives Through Water-Pot Drives"
      videoDescription="Watch our volunteers install and refill clean water basins across local habitats so birds and animals stay hydrated through peak heat."
    >
      <WaterWildLifeHistory />
    </DepartmentShell>
  );
};

export default WaterWildlife;
