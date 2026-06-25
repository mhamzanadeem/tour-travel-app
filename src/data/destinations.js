/**
 * Static data for all destinations
 * Used across Home (featured) and Destinations page (full list)
 */

import skarduImage from '../assets/images/Skardu.jpg';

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
    image:
      "https://lh3.googleusercontent.com/aida/AP1WRLuH1XCcqraleJZLPNJaB0nwE5yuE46rScEGWglk6Yi5D96AUddP_W-ox46XbQ_x-fcqcRGbrUzgvPlcjjZLL9Q-PjECmAoq3-_VV_uJKushSZUyTR8n_3_2Zl2MjN1oI9yoMKg_1QkmQqFibICAzYO-jY4W8I9-iwv1BJCCEEYxLyT4dDBx-31aVkDfr0O2rTK_wPbvr0ZFhjnsL0IPJmWhTaqgNWeJEiaiX11zamLlbGQlAdS3r7oA7ho",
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
    image: skarduImage,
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
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDA8-ANGR5GYD1fQV6MBk7WMHivYH3UXZCTFwpvoXsuczloKqSZrQITpIOEGTLg2W9wGvilkGImINK8tzDLLY2rvAW-mFtS-tb8EO9WYWPOVDwNJuKtc2ThSHKP001HfqXKjOXvPCqNnPzAbBf_EqKo8BUiLUh0kLVUt562-DjFAscXyJLsGww-NkGBxeF9epyYVxGDuVVdMxwto1xIZynXmGLFg1vptvWwlhxeEibLBuiq4NJ7vHT4ha-O_U6NWjXhzycTvNw6LRc",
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
    image:
      "https://lh3.googleusercontent.com/aida/AP1WRLsEJY7132ogr0cnpbOrE49vIy3R_ZTYz4lLFUQ4ovsNOUZuyJpqTu-dsucEyrMzns28aZkWjh5ex1Bfw1qNuZLsvKf6_9g3c6weba4S-m5YGhq1HMtba28j_ueOg18No2jWhAZAgZTNb1xdSO1vJ1mvgFow15m87OcEC9Xf1GK0aSKAIpIABbl4roT4WOxUjINESo64RPvlqxj5HbEVlvqWWBnXwkYIK64mbKDj1j2MdkPfX_YVQE4sefU",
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
    image:
      "https://lh3.googleusercontent.com/aida/AP1WRLsBiTIWH-QvkIMIfmyrUMFyYNCY3MZhlskQdkrhYhbxVZD-4MBJsxAm-1hRLYok1V79fnjLw0CDqYiDUH-JOVURw1s16tSA81STryMlLn8vAFqX-bRRsDWzp8cAiurBASwNHPdwgYDPFM65lB1NoC11R4hY16qyhBNR_BC8EjyzAKP-nuT39PWZ8XcXgRNKPDHlmQvL9xJ3ddd7kDcPVV6sC95-MIi7sppqRpPEUOhWdhymqyC_EQY441k",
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
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCSEFzHhcD5Do_8gOLEc3nnEOWdL3QJxp8n5ppyoz9yhqXdryrykIL2XiiBwRue5pEX_T0V7UMl-N3oOQx6pjYqaK7_EXwGM-Xai8QyE3BJu6SQZ0styemsXRaLA69RqfQfprT8DkA69_32SNFD0fih4ipDS66zq5b05SDrwkFRWcOMVSqSFMoIRbD5_d_uGGnSPLmNIzFPVUY-YvMzm8IL-2yoh3ou6z13KZbh-Cetqpcp-1wsx5XJ23KsPmit1rtO96f-Bldd8Ks",
    alt: "Deosai Plains high altitude plateau",
  },
];

/** Subset shown on the Home page hero destination strip */
export const featuredDestinations = [
  {
    id: 1,
    name: "Hunza",
    region: "Gilgit-Baltistan",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBNAA9a3OPsbZY6ugEPFqoSEq1lTjNTvDo3P7YptL75cOhj38ymqWhmaHt-UQ42l0L0mv4lDZHqC1SmP3ew5KSg0rYHyIBq6OQJ4-aRx_mzEdr97zIvvhVuSIZoO8TufXq59h4LkQdu940L5bAhgNm7yFUTFWXjsTFS59b7q2kaeIMpl-5bXJA9drBv9mTnstVPaiLIbz1znl09yELR-V11L0yFzXsygZW0gK7itCCaKBwESf1iUTs0rPUzp3B0MH6KsD-wJpZ0l2o",
    alt: "Hunza Valley",
  },
  {
    id: 2,
    name: "Skardu",
    region: "Gilgit-Baltistan",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCMxYZULun__Qjc1nFwiia86C0YCj5sWMFvTIoPvxFXzClcDUCCsH0wP2GHx50odWMXdSpOpHxIts8QfpWB1_nXsqkb81HPtmaecA_tIbyn6HkZGQ_MqPyvr6th27CkwthFP6t3vidUOZzwwTIEU5u_w1_5lzARZgvWe4Nn4VeMygsIUwMS3OPqWRuAie0olJrzCDhSpt2Dd7gPtadAibh-pZAxjiw2U3PJQlxS_KDBtWOjoC3JGgDLzyIVb-3zV8E_PEwT1-OcnQY",
    alt: "Skardu Valley",
  },
  {
    id: 3,
    name: "Naran",
    region: "Khyber Pakhtunkhwa",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBCSZic9IZK7sgz3lbhz9UbrIr1kzZTx4pYNnIldFmYtJYdZ1I0PIzblVwX0iV5rM3RmeUf8VhrvO_yX0EgyggBXWlhH0s54OPEmloNxXEF5-Pry01J5MBZL1soVug60HVKQDWj757oX2GspairsL9xyTG2l69zIH9veIvBH6OTSFZacQpcpoTPIrdGQlfgRfHglaUbiUdOuc_vjp8-SOeBm5MABFpiJqz-HGN5mEFM0aDc0b3VhZQg2outn-k95C9NUEC6cEYj7C0",
    alt: "Naran Valley",
  },
  {
    id: 4,
    name: "Kashmir",
    region: "Azad Kashmir",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuD-zdI3aHr2fi78QpB1Utc21xrc_AAVphZu3Ycp-FaUwa3ryc5YLYPfCIx4JmcXvGcIp-0U4k3Kk5zxNQcMbywseB-P95U8CS6QX1dMTbisVQIehh2h9RoM-90yxc524llOPoJBSgoRbYVEYlARr1Y35r3ETPkOfL6JBJ6inDVzL1tH70AqG182oExTA1YPWWWm7gM6m4-fJSj8pYNbdZTl6kGTNBKSS957i4bj_AOCufbex7Fc9kyxIK2HZIerAQHutyMYPNEW2Y4",
    alt: "Kashmir Valley",
  },
  {
    id: 5,
    name: "Fairy Meadows",
    region: "Nanga Parbat Base",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAmGwD8L7fSY21nkJ1DazBPiIy1QsK5Ul3Lpxsa2DyfUmjOGJgKzYd6BhRQurVjLTQzEt_MWZv-U2Y8pFDcyVoIhWZHq-70mLBLmpAqJx3iQa7zVR4RZ3pKTRs4w2Zk7bPTichK1x3TLzPfgF3OJOyV3WtubhSas56Enlzk4aLVgKcs8NcToTLgldmK_6Eejvj9H7r2QOzpiUzdswrGLumPdHt1WhnMlY-d9M0SbSOIRG_sZ1UQah5QfWBbZCPw8c83UE1ejP4oWyU",
    alt: "Fairy Meadows",
  },
];
