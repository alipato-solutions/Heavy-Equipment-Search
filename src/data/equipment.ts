export type EquipmentCategory =
  | "aerial"
  | "excavator"
  | "truck"
  | "loader";

export interface EquipmentUnit {
  id: string;
  name: string;
  shortTitle: string;
  brand: "Sinotruk HOWO" | "XCMG" | "SHACMAN";
  category: EquipmentCategory;
  categoryLabel: string;
  badgeTop: string; // e.g., "23m / 5T", "21.2 Tons"
  year: string;
  condition: "Brand New" | "Ready Stock";
  priceLabel: string; // e.g., "FOR QUOTE", "ASK PRICE"
  tagline: string;
  studioImage: string;
  jobsiteImage: string;
  featuredInHero?: boolean;
  featuredInLineup?: boolean;
  specialOffer?: boolean;
  verifiedFromFb?: boolean;
  heroStat?: {
    eyebrow: string;
    value: string;
    unit: string;
    caption: string;
  };
  quickSpecs: [
    { label: string; value: string },
    { label: string; value: string },
    { label: string; value: string }
  ];
  compactMeta: string; // For HallAuto-style dark card bottom-left
  fullSpecs: { label: string; value: string }[];
  highlights: string[];
}

export const EQUIPMENT_UNITS: EquipmentUnit[] = [
  {
    id: "howo-gk25-manlift",
    name: "Sinotruk HOWO GK25 Aerial Manlift + 5T Boom",
    shortTitle: "HOWO GK25 MANLIFT",
    brand: "Sinotruk HOWO",
    category: "aerial",
    categoryLabel: "Aerial & Manlifts",
    badgeTop: "23m / 5T",
    year: "2025 Model",
    condition: "Brand New",
    priceLabel: "FOR QUOTE",
    tagline: "One Truck, 10 Industries — 23m telescopic aerial platform with 5-ton boom crane.",
    studioImage: "/images/howo-gk25-manlift.png",
    jobsiteImage: "/images/jobsite-manlift.jpg",
    featuredInHero: true,
    featuredInLineup: true,
    specialOffer: true,
    verifiedFromFb: true,
    heroStat: {
      eyebrow: "MAX REACH",
      value: "23",
      unit: "m",
      caption: "5T BOOM • 360° ROTATION",
    },
    quickSpecs: [
      { label: "Max working height", value: "23 m" },
      { label: "Crane lift capacity", value: "5,000 kg" },
      { label: "Horizontal reach", value: "16 m" },
    ],
    compactMeta: "23m Height • 5T Crane",
    fullSpecs: [
      { label: "Chassis", value: "Sinotruk HOWO 4x2 (5th-Gen)" },
      { label: "Engine Model", value: "WP2.3Q140E62" },
      { label: "Max Working Height", value: "23 m (7-Section Telescopic Boom)" },
      { label: "Max Working Radius", value: "16 m" },
      { label: "Crane Lifting Capacity", value: "5,000 kg (5 Tons)" },
      { label: "Platform Rated Load", value: "230 kg (2 Persons, Insulated Option)" },
      { label: "Slewing Rotation", value: "360° Continuous Rotation" },
      { label: "Overall Dimensions", value: "5,998 × 2,250 × 3,060 mm" },
      { label: "Total Mass / Flatbed", value: "4,495 kg / 3,300 × 2,100 mm" },
      { label: "Outriggers & Controls", value: "H-Type Hydraulic + Dual & Remote Control" },
    ],
    highlights: [
      "Built for MERALCO/electrical contractors, LGUs, NDRRMO, solar & billboard crews",
      "Dual operator stations (upper basket + lower truck) plus wireless remote",
      "Compact 4x2 wheelbase easily navigates city streets and municipal roads",
      "Available for immediate dispatch across Luzon, Visayas & Mindanao",
    ],
  },
  {
    id: "xcmg-xe200ga-excavator",
    name: "XCMG XE200GA Hydraulic Excavator",
    shortTitle: "XCMG XE200GA",
    brand: "XCMG",
    category: "excavator",
    categoryLabel: "Excavators",
    badgeTop: "21.2 Tons",
    year: "2025 Model",
    condition: "Brand New",
    priceLabel: "FOR QUOTE",
    tagline: "Heavy-duty 21.2-ton crawler excavator powered by Cummins F4.5CS4168 with positive-flow hydraulics.",
    studioImage: "/images/xcmg-xe200ga-excavator.png",
    jobsiteImage: "/images/jobsite-excavator.jpg",
    featuredInHero: true,
    featuredInLineup: true,
    specialOffer: true,
    verifiedFromFb: true,
    heroStat: {
      eyebrow: "OPERATING WT",
      value: "21.2",
      unit: "T",
      caption: "CUMMINS 125KW • 0.93m³",
    },
    quickSpecs: [
      { label: "Engine power", value: "125 kW" },
      { label: "Bucket capacity", value: "0.93 m³" },
      { label: "Max digging depth", value: "6,460 mm" },
    ],
    compactMeta: "21.2T • 0.93 m³ Bucket",
    fullSpecs: [
      { label: "Operating Weight", value: "21,200 kg" },
      { label: "Engine", value: "Cummins F4.5CS4168 (125 kW)" },
      { label: "Standard Bucket Capacity", value: "0.93 m³" },
      { label: "Bucket Digging Force", value: "149 kN" },
      { label: "Max Digging Radius", value: "9,790 mm" },
      { label: "Max Digging Depth", value: "6,460 mm" },
      { label: "Hydraulic System", value: "Electronically Controlled Positive-Flow" },
      { label: "Operator Cabin", value: "Pressurized Cab with Digital HMI Display" },
    ],
    highlights: [
      "Proven Cummins 125 kW engine tuned for low fuel consumption and high torque",
      "149 kN bucket breakout force ideal for road, bridge & quarry excavation",
      "Pressurized A/C cabin with smart HMI diagnostic display for all-day comfort",
      "Ready for municipal, irrigation, commercial & infrastructure contracts",
    ],
  },
  {
    id: "shacman-x3000-dump",
    name: "SHACMAN X3000 6x4 Dump Truck",
    shortTitle: "SHACMAN X3000 DUMP",
    brand: "SHACMAN",
    category: "truck",
    categoryLabel: "Dump & Haulage",
    badgeTop: "6x4 • 20m³",
    year: "2025 Model",
    condition: "Ready Stock",
    priceLabel: "FOR QUOTE",
    tagline: "10-wheeler Cummins-powered quarry and construction dump truck engineered for heavy payloads.",
    studioImage: "/images/shacman-x3000-dump.png",
    jobsiteImage: "/images/jobsite-dump-truck.jpg",
    featuredInHero: true,
    featuredInLineup: true,
    specialOffer: true,
    verifiedFromFb: true,
    heroStat: {
      eyebrow: "HAUL CAPACITY",
      value: "20",
      unit: "m³",
      caption: "6x4 CUMMINS POWER",
    },
    quickSpecs: [
      { label: "Drive configuration", value: "6x4 10W" },
      { label: "Dump body volume", value: "18–20 m³" },
      { label: "Engine output", value: "380–400 HP" },
    ],
    compactMeta: "6x4 • 380–400 HP",
    fullSpecs: [
      { label: "Drive Type", value: "6x4 (10-Wheeler Heavy Duty)" },
      { label: "Engine", value: "Cummins / Weichai 380–400 HP Euro IV/V" },
      { label: "Transmission", value: "FAST 12-Speed Manual (12JSD)" },
      { label: "Axles", value: "MAN 9.5T Front / 16T Double-Reduction Rear" },
      { label: "Dump Box Volume", value: "18–20 m³ High-Strength Steel" },
      { label: "Hydraulic Hoist", value: "HYVA Front-Lift Telescopic Cylinder" },
      { label: "Tires", value: "12.00R20 Heavy Mining Radials" },
    ],
    highlights: [
      "Proven Cummins Power & FAST 12-speed drivetrain for steep quarry hauls",
      "Reinforced wear-resistant steel dump box with front-tipping HYVA cylinder",
      "High-comfort X3000 cabin with air suspension seat and full A/C",
      "Multiple color options and fleet bulk-order discounts available",
    ],
  },
  {
    id: "shacman-x3000-tractor",
    name: "SHACMAN X3000 6x4 Tractor Head",
    shortTitle: "SHACMAN TRACTOR HEAD",
    brand: "SHACMAN",
    category: "truck",
    categoryLabel: "Dump & Haulage",
    badgeTop: "400–430 HP",
    year: "2025 Model",
    condition: "Ready Stock",
    priceLabel: "FOR QUOTE",
    tagline: "Heavy-duty 6x4 prime mover built for lowbed equipment transport, container haulage, and long-distance logistics.",
    studioImage: "/images/shacman-x3000-tractor.png",
    jobsiteImage: "/images/jobsite-dump-truck.jpg",
    featuredInLineup: true,
    specialOffer: false,
    verifiedFromFb: true,
    quickSpecs: [
      { label: "Drive type", value: "6x4 Prime" },
      { label: "Engine output", value: "400–430 HP" },
      { label: "Fifth wheel", value: "50# / 90#" },
    ],
    compactMeta: "6x4 • Prime Mover",
    fullSpecs: [
      { label: "Drive Configuration", value: "6x4 Heavy Prime Mover" },
      { label: "Engine", value: "Cummins ISM / Weichai 400–430 HP" },
      { label: "Transmission", value: "FAST 12-Speed Synchronized" },
      { label: "Fifth Wheel", value: "JOST 50# or 90# Heavy-Duty Saddle" },
      { label: "GCW Rating", value: "Up to 60–80 Tons (Lowbed Capable)" },
      { label: "Cabin", value: "X3000 High-Roof Sleeper Cab w/ A/C" },
    ],
    highlights: [
      "Ideal prime mover for heavy equipment lowbed trailers and port containers",
      "Fuel-efficient long-haul highway gearing with strong gradeability",
      "Ergonomic sleeper cab with dual bunks and pneumatic suspension",
    ],
  },
  {
    id: "xcmg-lw300fn-loader",
    name: "XCMG LW300FN Wheel Loader",
    shortTitle: "XCMG WHEEL LOADER",
    brand: "XCMG",
    category: "loader",
    categoryLabel: "Loaders & Cranes",
    badgeTop: "3.0 Tons",
    year: "2025 Model",
    condition: "Brand New",
    priceLabel: "FOR QUOTE",
    tagline: "Reliable 3-ton front-end wheel loader with 1.8 m³ bucket for batching plants, sand yards, and road projects.",
    studioImage: "/images/xcmg-wheel-loader.png",
    jobsiteImage: "/images/jobsite-wheel-loader.jpg",
    featuredInLineup: true,
    specialOffer: true,
    verifiedFromFb: false,
    quickSpecs: [
      { label: "Rated load", value: "3,000 kg" },
      { label: "Bucket capacity", value: "1.8 m³" },
      { label: "Engine power", value: "92 kW" },
    ],
    compactMeta: "3T Load • 1.8 m³ Bucket",
    fullSpecs: [
      { label: "Rated Operating Load", value: "3,000 kg" },
      { label: "Bucket Capacity", value: "1.8 m³" },
      { label: "Operating Weight", value: "10,600 kg" },
      { label: "Engine", value: "Weichai WP6G125E22 (92 kW / 125 HP)" },
      { label: "Max Breakout Force", value: "130 kN" },
      { label: "Dumping Clearance", value: "2,930 mm" },
    ],
    highlights: [
      "Industry workhorse for concrete batching plants, gravel yards & civil works",
      "Fast 10.3-second hydraulic cycle time maximizes hourly tonnage loaded",
      "Simple maintenance access with readily available parts nationwide",
    ],
  },
  {
    id: "howo-10t-boom-crane",
    name: "Sinotruk HOWO 6x4 10-Ton Boom Truck",
    shortTitle: "HOWO 10T BOOM TRUCK",
    brand: "Sinotruk HOWO",
    category: "aerial",
    categoryLabel: "Aerial & Manlifts",
    badgeTop: "10T Crane",
    year: "2025 Model",
    condition: "Brand New",
    priceLabel: "FOR QUOTE",
    tagline: "Heavy 6x4 flatbed cargo carrier equipped with a 10-ton telescopic hydraulic boom crane for heavy material lifting.",
    studioImage: "/images/howo-boom-crane.png",
    jobsiteImage: "/images/jobsite-crane-truck.jpg",
    featuredInLineup: false,
    specialOffer: true,
    verifiedFromFb: false,
    quickSpecs: [
      { label: "Max crane lift", value: "10,000 kg" },
      { label: "Working radius", value: "16.5 m" },
      { label: "Cargo bed length", value: "6.8 m" },
    ],
    compactMeta: "6x4 • 10T Boom Crane",
    fullSpecs: [
      { label: "Truck Chassis", value: "Sinotruk HOWO 6x4 Heavy Flatbed" },
      { label: "Crane Capacity", value: "10,000 kg (10 Tons)" },
      { label: "Boom Sections", value: "4-Section Telescopic Hydraulic Boom" },
      { label: "Max Lifting Height", value: "18.5 m" },
      { label: "Cargo Bed", value: "6,800 × 2,400 mm Reinforced Steel Dropside" },
      { label: "Outriggers", value: "Front & Rear Hydraulic Stabilizer Legs" },
    ],
    highlights: [
      "Combines heavy steel/transformer hauling and self-loading crane in one truck",
      "Ideal for electrical substations, precast concrete, and warehouse steelworks",
      "Optional detachable man-basket attachment available upon request",
    ],
  },
];

export const CATEGORY_FILTERS: { id: "all" | EquipmentCategory; label: string }[] = [
  { id: "all", label: "All Equipment" },
  { id: "aerial", label: "Aerial & Boom Trucks" },
  { id: "excavator", label: "Excavators" },
  { id: "truck", label: "Dump & Tractor Trucks" },
  { id: "loader", label: "Wheel Loaders" },
];
