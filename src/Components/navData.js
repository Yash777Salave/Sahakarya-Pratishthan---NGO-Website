import {
  FaGraduationCap,
  FaHeartbeat,
  FaTree,
  FaPaw,
  FaUtensils,
  FaHandsHelping,
  FaUsers,
  FaHome,
  FaInfoCircle,
  FaPhoneAlt,
  FaHeart,
} from "react-icons/fa";

/**
 * Navigation Items Configuration
 * Separating navigation data from UI logic ensures maintainability,
 * easy additions/modifications of menu links, and headless adaptability.
 */
export const NAV_ITEMS = [
  {
    id: "nav-home",
    label: "Home",
    path: "/",
    icon: <FaHome aria-hidden="true" />,
  },
  {
    id: "nav-about",
    label: "About Us",
    path: "/about",
    icon: <FaInfoCircle aria-hidden="true" />,
  },
  {
    id: "nav-initiatives",
    label: "Our Initiatives",
    isDropdown: true,
    // When any child path matches, parent is highlighted as active
    children: [
      {
        id: "child-education",
        label: "Child Education",
        path: "/education",
        description: "Empowering underprivileged & special needs children with learning kits & support",
        icon: <FaGraduationCap aria-hidden="true" />,
        badge: "Education",
        badgeColor: "blue",
      },
      {
        id: "health-medical",
        label: "Health & Medical",
        path: "/health",
        description: "Free medical checkups, dental care, and eye check camps across rural areas",
        icon: <FaHeartbeat aria-hidden="true" />,
        badge: "Healthcare",
        badgeColor: "rose",
      },
      {
        id: "tree-plantation",
        label: "Tree Plantation",
        path: "/treeplantation",
        description: "Environmental restoration, community greening, and native flora conservation",
        icon: <FaTree aria-hidden="true" />,
        badge: "Environment",
        badgeColor: "emerald",
      },
      {
        id: "water-wildlife",
        label: "Water for Wildlife",
        path: "/waterwildlife",
        description: "Installing vital watering basins and hydration stations for wild animals and birds",
        icon: <FaPaw aria-hidden="true" />,
        badge: "Wildlife",
        badgeColor: "amber",
      },
      {
        id: "food-donation",
        label: "Food Donation",
        path: "/foodDonation",
        description: "Nutritious meal distribution and essential grocery kits for families in need",
        icon: <FaUtensils aria-hidden="true" />,
        badge: "Relief",
        badgeColor: "orange",
      },
      {
        id: "extra-activities",
        label: "Extra Activities",
        path: "/extraActivity",
        description: "Youth engagement drives, festival celebrations, and social awareness programs",
        icon: <FaHandsHelping aria-hidden="true" />,
        badge: "Community",
        badgeColor: "purple",
      },
    ],
  },
  {
    id: "nav-team",
    label: "Our Team",
    path: "/team",
    icon: <FaUsers aria-hidden="true" />,
  },
  {
    id: "nav-contact",
    label: "Contact Us",
    path: "/contact",
    icon: <FaPhoneAlt aria-hidden="true" />,
  },
];

export const CTA_CONFIG = {
  label: "Donate Now",
  path: "/donate-us",
  icon: <FaHeart aria-hidden="true" />,
  ariaLabel: "Donate to Sahakarya Pratishthan NGO",
};

export const CONTACT_INFO = {
  address: "Plot 46, Krushi Colony, Aadarsh Nagar, Deopur, Dhule, MH 424005",
  phone: "09404476136",
  phoneDisplay: "+91 94044 76136",
  email: "info@sahkaryapratisthan.org",
  registration: "Reg. No: Maharashtra / 1234 / Dhule",
};
