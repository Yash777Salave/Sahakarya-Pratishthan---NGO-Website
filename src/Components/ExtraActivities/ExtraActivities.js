import React from "react";
import { FaPalette } from "react-icons/fa";
import DepartmentShell from "../shared/DepartmentShell";
import ExtraActivityHistory from "./ExtraActivityHistory";
import firstImage from "../../Assets/homeImages/firstImage.jpg";
import video from "../../Assets/ExtraActivity/Videos/ExtraActivityVideo.mp4";

const ExtraActivities = () => {
  return (
    <DepartmentShell
      theme="purple"
      badge="Community Drives"
      icon={<FaPalette />}
      title="Extra Activities & Drives"
      subtitle="Bringing joy and unity through children’s art events, elderly care home visits, festive celebrations, and social awareness drives."
      bannerImage={firstImage}
      activeRoute="/extraActivity"
      videoSrc={video}
      videoBadge="Community Highlight"
      videoTitle="Moments of Joy & Togetherness"
      videoDescription="See how our youth volunteers engage communities with creative workshops, care visits, and collaborative grassroots activities."
    >
      <ExtraActivityHistory />
    </DepartmentShell>
  );
};

export default ExtraActivities;
