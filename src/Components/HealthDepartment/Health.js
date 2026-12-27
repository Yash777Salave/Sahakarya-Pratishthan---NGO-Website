import React from "react";
import { FaHandHoldingMedical } from "react-icons/fa";
import DepartmentShell from "../shared/DepartmentShell";
import HealthHistory from "./HealthHistory";
import thirdImage from "../../Assets/homeImages/thirdImage.jpg";

const Health = () => {
  return (
    <DepartmentShell
      theme="rose"
      badge="Healthcare Initiative"
      icon={<FaHandHoldingMedical />}
      title="Medical & Health Camps"
      subtitle="Delivering free full-body checkups, dental care, eye care, and essential medicines across schools and rural villages."
      bannerImage={thirdImage}
      activeRoute="/health"
    >
      <HealthHistory />
    </DepartmentShell>
  );
};

export default Health;
