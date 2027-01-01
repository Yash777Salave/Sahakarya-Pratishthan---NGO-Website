import React from "react";
import { FaGraduationCap } from "react-icons/fa";
import DepartmentShell from "../shared/DepartmentShell";
import Educationhistory from "./Educationhistory";
import educationfirst from "../../Assets/Education/SliderImage/eudcationfirst.jpg";

const Education = () => {
  return (
    <DepartmentShell
      theme="blue"
      badge="Education Initiative"
      icon={<FaGraduationCap />}
      title="Child Education & Mentoring"
      subtitle="Equipping underprivileged and special needs children with school essentials, learning tools, and continuous academic support."
      bannerImage={educationfirst}
      activeRoute="/education"
    >
      <Educationhistory />
    </DepartmentShell>
  );
};

export default Education;
