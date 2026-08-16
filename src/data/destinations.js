/**
 * Static data for all destinations
 * Used across Home (featured) and Destinations page (full list)
 */

export const destinations = [
  {
    id: 1,
    name: "Hunza Valley",
    region: "Gilgit-Baltistan",
    description:
      '"The Shangri-La of the North" — A landscape of vibrant orchards and towering peaks.',
    price: "$450+",
    duration: "5 Days",
    badge: "Premium",
    badgeIcon: "grade",
    image: "/images/hunza.jpg",
    alt: "Hunza Valley landscape with Rakaposhi peak",
  },
  {
    id: 2,
    name: "Skardu",
    region: "Gilgit-Baltistan",
    description:
      "Gateway to the World's Highest Peaks and the majestic Cold Desert dunes.",
    price: "$550+",
    duration: "6 Days",
    badge: "Karakoram",
    badgeIcon: "landscape",
    image: "/images/nanga-parbat.jpg",
    alt: "Skardu valley and cold desert",
  },
  {
    id: 3,
    name: "Naran Kaghan",
    region: "Khyber Pakhtunkhwa",
    description:
      "Land of the Enchanting Lake Saif-ul-Malook and lush forest trails.",
    price: "$350+",
    duration: "4 Days",
    badge: "Lakes",
    badgeIcon: "water",
    image: "/images/swat.jpg",
    alt: "Lake Saif-ul-Malook in Naran Valley",
  },
  {
    id: 4,
    name: "Neelum Valley",
    region: "Azad Kashmir",
    description:
      "The Paradise on Earth — Verdant green forests and winding turquoise rivers.",
    price: "$400+",
    duration: "5 Days",
    badge: "Kashmir",
    badgeIcon: "nature",
    image: "/images/nanga-parbat.jpg",
    alt: "Neelum Valley lush green forests",
  },
  {
    id: 5,
    name: "Fairy Meadows",
    region: "Nanga Parbat Base",
    description:
      "At the Base of Nanga Parbat — Alpine plateaus where the silence is majestic.",
    price: "$480+",
    duration: "4 Days",
    badge: "Trek",
    badgeIcon: "filter_hdr",
    image: "/images/neelum.jpg",
    alt: "Fairy Meadows with Nanga Parbat",
  },
  {
    id: 6,
    name: "Deosai Plains",
    region: "Gilgit-Baltistan",
    description:
      "The Land of Giants — The world's second highest plateau teeming with wildlife.",
    price: "$300+",
    duration: "3 Days",
    badge: "High Altitude",
    badgeIcon: "stars",
    image: "/images/nanga-parbat.jpg",
    alt: "Deosai Plains high altitude plateau",
  },
];

/** Subset shown on the Home page hero destination strip */
export const featuredDestinations = [
  {
    id: 1,
    name: "Hunza",
    region: "Gilgit-Baltistan",
    image: "/images/hunza.jpg",
    alt: "Hunza Valley",
  },
  {
    id: 2,
    name: "Skardu",
    region: "Gilgit-Baltistan",
    image: "/images/nanga-parbat.jpg",
    alt: "Skardu Valley",
  },
  {
    id: 3,
    name: "Naran",
    region: "Khyber Pakhtunkhwa",
    image: "/images/swat.jpg",
    alt: "Naran Valley",
  },
  {
    id: 4,
    name: "Kashmir",
    region: "Azad Kashmir",
    image: "/images/neelum.jpg",
    alt: "Kashmir Valley",
  },
  {
    id: 5,
    name: "Fairy Meadows",
    region: "Nanga Parbat Base",
    image: "/images/nanga parbat.jpg",
    alt: "Fairy Meadows",
  },
];
