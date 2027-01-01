import React from "react";
import { FaTree } from "react-icons/fa";
import DepartmentShell from "../shared/DepartmentShell";
import TreePlantationhistory from "./TreePlantationhistory";
import firstImage from "../../Assets/homeImages/firstImage.jpg";

const Treeplantation = () => {
  return (
    <DepartmentShell
      theme="emerald"
      badge="Environment Initiative"
      icon={<FaTree />}
      title="Tree Plantation & Greening"
      subtitle="Planting and nurturing native saplings across schools, public grounds, and green corridors for a sustainable tomorrow."
      bannerImage={firstImage}
      activeRoute="/treeplantation"
    >
      <TreePlantationhistory />
    </DepartmentShell>
  );
};

export default Treeplantation;
