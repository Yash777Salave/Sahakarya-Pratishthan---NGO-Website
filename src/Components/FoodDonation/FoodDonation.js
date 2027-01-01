import React from "react";
import { FaUtensils } from "react-icons/fa";
import DepartmentShell from "../shared/DepartmentShell";
import FoodDonationHistory from "./FoodDonationHistory";
import firstImage from "../../Assets/homeImages/firstImage.jpg";

const FoodDonation = () => {
  return (
    <DepartmentShell
      theme="orange"
      badge="Food Relief Initiative"
      icon={<FaUtensils />}
      title="Food Donation & Nutrition"
      subtitle="Distributing wholesome meals and essential dry grocery kits to marginalized families, elderly shelters, and communities in need."
      bannerImage={firstImage}
      activeRoute="/foodDonation"
    >
      <FoodDonationHistory />
    </DepartmentShell>
  );
};

export default FoodDonation;
