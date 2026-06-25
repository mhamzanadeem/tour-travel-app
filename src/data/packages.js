/**
 * Static data for tour packages
 * Used on Packages page and Home page featured section
 */

/** Full package cards (Packages page — horizontal layout) */
export const packages = [
  {
    id: 1,
    title: "Family Expedition",
    category: "Family",
    badge: "Family Favorite",
    badgeVariant: "secondary",
    location: "Hunza, Skardu",
    price: "$1,500",
    priceUnit: "Per Family",
    duration: "7 Days",
    groupInfo: "Up to 4 pax",
    groupIcon: "group",
    image:
      "https://lh3.googleusercontent.com/aida/AP1WRLuH1XCcqraleJZLPNJaB0nwE5yuE46rScEGWglk6Yi5D96AUddP_W-ox46XbQ_x-fcqcRGbrUzgvPlcjjZLL9Q-PjECmAoq3-_VV_uJKushSZUyTR8n_3_2Zl2MjN1oI9yoMKg_1QkmQqFibICAzYO-jY4W8I9-iwv1BJCCEEYxLyT4dDBx-31aVkDfr0O2rTK_wPbvr0ZFhjnsL0IPJmWhTaqgNWeJEiaiX11zamLlbGQlAdS3r7oA7ho",
    alt: "Hunza Valley family trip",
    features: [
      { icon: "directions_car", label: "Luxury transport & chauffeur" },
      { icon: "hotel", label: "Premium 4-star hotel stays" },
      { icon: "child_care", label: "Dedicated kids' activities" },
    ],
    buttonVariant: "primary",
  },
  {
    id: 2,
    title: "Alpine Honeymoon",
    category: "Romantic",
    badge: "Romantic Escape",
    badgeVariant: "tertiary",
    location: "Neelum Valley, Fairy Meadows",
    price: "$2,200",
    priceUnit: "Per Couple",
    duration: "5 Days",
    groupInfo: "Couples Only",
    groupIcon: "favorite",
    image:
      "https://lh3.googleusercontent.com/aida/AP1WRLsEJY7132ogr0cnpbOrE49vIy3R_ZTYz4lLFUQ4ovsNOUZuyJpqTu-dsucEyrMzns28aZkWjh5ex1Bfw1qNuZLsvKf6_9g3c6weba4S-m5YGhq1HMtba28j_ueOg18No2jWhAZAgZTNb1xdSO1vJ1mvgFow15m87OcEC9Xf1GK0aSKAIpIABbl4roT4WOxUjINESo64RPvlqxj5HbEVlvqWWBnXwkYIK64mbKDj1j2MdkPfX_YVQE4sefU",
    alt: "Neelum Valley romantic escape",
    features: [
      { icon: "minor_crash", label: "Private luxury sedan" },
      { icon: "restaurant", label: "Candlelight mountain dinners" },
      { icon: "spa", label: "Luxury resort & cabin stays" },
    ],
    buttonVariant: "secondary",
  },
  {
    id: 3,
    title: "High-Peak Trek",
    category: "Adventure",
    badge: "Expert Guide",
    badgeVariant: "primary",
    location: "Deosai Plains, Nanga Parbat",
    price: "$1,800",
    priceUnit: "Per Person",
    duration: "10 Days",
    groupInfo: "Advanced",
    groupIcon: "hiking",
    image:
      "https://lh3.googleusercontent.com/aida/AP1WRLsaENZnNy0fxxO1jW1N7fXC9UxqMXTdOL3ARqk1-PvM7ygGGplPkjyB-QFH4SwI65iTJ_Y_3PqIHpiN3zV3_2E1u6rMSjvliC2-WQ34w7iz1cl0WxGjOiqFN86DNTKp-6TUFK_iHt-KNV4tbI4e1BqP-ExfhrxLs1gSIygTepWuKV-2tQzjB00IaoisSvNK1sezpkcfl1Tf6N5L_iX-4lu05XhKhnTvYmJhZVNWWP1Wu1uCgSs8X3picak",
    alt: "Deosai Plains high-peak trek",
    features: [
      { icon: "hiking", label: "Professional trekking gear" },
      { icon: "explore", label: "Certified local alpine guides" },
      { icon: "camping", label: "Full camping equipment set" },
    ],
    buttonVariant: "primary",
  },
  {
    id: 4,
    title: "Cultural Explorer",
    category: "Family",
    badge: "Best Value",
    badgeVariant: "green",
    location: "Naran Kaghan, Swat Valley",
    price: "$800",
    priceUnit: "Per Student",
    duration: "6 Days",
    groupInfo: "20+ People",
    groupIcon: "groups",
    image:
      "https://lh3.googleusercontent.com/aida/AP1WRLsBiTIWH-QvkIMIfmyrUMFyYNCY3MZhlskQdkrhYhbxVZD-4MBJsxAm-1hRLYok1V79fnjLw0CDqYiDUH-JOVURw1s16tSA81STryMlLn8vAFqX-bRRsDWzp8cAiurBASwNHPdwgYDPFM65lB1NoC11R4hY16qyhBNR_BC8EjyzAKP-nuT39PWZ8XcXgRNKPDHlmQvL9xJ3ddd7kDcPVV6sC95-MIi7sppqRpPEUOhWdhymqyC_EQY441k",
    alt: "Fairy Meadows cultural tour",
    features: [
      { icon: "directions_bus", label: "Coaster transport (A/C)" },
      { icon: "apartment", label: "Shared group accommodations" },
      { icon: "museum", label: "Guided cultural site tours" },
    ],
    buttonVariant: "primary",
  },
];

/** Featured packages shown on Home page (vertical card layout) */
export const featuredPackages = [
  {
    id: 1,
    title: "The Ultimate Hunza Expedition",
    description:
      "8 days of premium discovery through Altit Fort, Eagle's Nest, and Attabad Lake.",
    price: "$1,299",
    rating: "4.9",
    reviews: 124,
    duration: "8 Days",
    difficulty: "Moderate",
    difficultyIcon: "hiking",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCPYhYmh6cVJgfZCRtavdH7DBrM--mKiB4szFevDhvPCxHW-Dx85gWGIHBwxdZ4Pr929N2qiDkGIcB2CptqmW4VK3FhQFTyFFuTP_00xHP0-PWH-B2makejgduY8sFKiUYXdQ4CFXvggc-9lTj8fTLYwTAeeXnJFAt0At_-AcnlRDac04Eof8w5Af6_R9WSxDf5b0AXv08OP64q_XulTbs6MDGX3hncCAdgYL88rigG-aTQWrvSnxE4nZje3flPiFCnQ0v7ZT97YE8",
    alt: "Hunza expedition luxury camp",
  },
  {
    id: 2,
    title: "Skardu & Deosai Plains Safari",
    description:
      "A wild 10-day journey to the high altitude desert and the land of giants.",
    price: "$1,450",
    rating: "5.0",
    reviews: 89,
    duration: "10 Days",
    difficulty: "Adventure",
    difficultyIcon: "ac_unit",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCGWNlKP4vKwefeRryB5WEyFk2vwbz6LNngsy7xwf7LcFUfPEcySX3zI38PYWOVcnxO192cRWWPFPTLAYtHLhNHLhd0YChyntWU0Rx62nwBwP3xQSJkla9fbd7ZLygb9fIrQLmkH2k02uqBB3p5NkoQCuxSFAeLl6Z931ItJzPvDscM3Gd1t1OK6e4GrpE7ueZCLdkAXPpmkS-ydtjC57m7c3I8PfOrwIkAgqA8Ia5XHqXfC6Mx1cDSLPZwVprN50WdSnN54RUI__A",
    alt: "Deosai plains safari",
  },
  {
    id: 3,
    title: "Fairy Meadows Base Camp Trek",
    description:
      "6 days of pure nature under the shadows of the Killer Mountain, Nanga Parbat.",
    price: "$980",
    rating: "4.8",
    reviews: 156,
    duration: "6 Days",
    difficulty: "Trek",
    difficultyIcon: "landscape",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDLcce-MiIRI3no0Uz3rH7v_lPapzdHwxs105pyiufWUuExgguTmzNHYYrqX-bZpEc5JGkPpC-bV1aRhuNC46bjnaZlxgrp6QKars3_cKmhH3Kjzh3wHnPxC88O5sbsXyNwEXFERLkA55xVT6TSph9vaJYVKfmFLYWTiKs7AGaVRxD2J8WCm_KqjJ9APo9MOnxLHj_rI9PtaLzUC6C4ttI2yVIar_9AOxHSHeK2S-q7MANl-bGt5f9kR1QpCrGiF3BOyeWOG5G5QpQ",
    alt: "Fairy Meadows base camp",
  },
];
