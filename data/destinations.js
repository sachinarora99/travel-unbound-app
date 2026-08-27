// Static destination data.
// Per the assignment brief, destination and pricing data is dummy/local
// data and does not require a database.

export const destinations = [
  // ---- India ----
  {
    id: 1,
    name: "Kerala",
    country: "India",
    image:
      "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1200&q=80",
    description:
      "Drift through the backwaters, sip fresh spice-garden air in Munnar and unwind on Kerala's palm-fringed beaches.",
    price: 25000,
    category: "india",
  },
  {
    id: 2,
    name: "Himachal Pradesh",
    country: "India",
    image:
      "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1200&q=80",
    description:
      "Snow-capped peaks, pine forests and hillside towns like Manali and Shimla make Himachal a Himalayan escape.",
    price: 22000,
    category: "india",
  },
  {
    id: 3,
    name: "Ladakh",
    country: "India",
    image:
      "https://images.unsplash.com/photo-1601797852351-cd0d178c5c6a?auto=format&fit=crop&w=1200&q=80",
    description:
      "High-altitude deserts, turquoise lakes and ancient monasteries define this dramatic Himalayan landscape.",
    price: 32000,
    category: "india",
  },
  {
    id: 4,
    name: "Andaman",
    country: "India",
    image:
      "https://images.unsplash.com/photo-1589197331516-4d84b72ebde3?auto=format&fit=crop&w=1200&q=80",
    description:
      "Turquoise lagoons, coral reefs and white-sand beaches make the Andaman Islands a tropical paradise.",
    price: 28000,
    category: "india",
  },
  {
    id: 5,
    name: "Goa",
    country: "India",
    image:
      "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1200&q=80",
    description:
      "Golden beaches, Portuguese heritage and a laid-back coastal vibe make Goa India's favourite getaway.",
    price: 18000,
    category: "india",
  },

  // ---- International ----
  {
    id: 6,
    name: "Kenya",
    country: "Kenya",
    image:
      "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1200&q=80",
    description:
      "Witness the Great Migration and Big Five up close on a safari across Kenya's iconic savannahs.",
    price: 145000,
    category: "international",
  },
  {
    id: 7,
    name: "Vietnam",
    country: "Vietnam",
    image:
      "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=1200&q=80",
    description:
      "Cruise the limestone karsts of Ha Long Bay and explore the vibrant streets of Hanoi and Hoi An.",
    price: 68000,
    category: "international",
  },
  {
    id: 8,
    name: "Tanzania",
    country: "Tanzania",
    image:
      "https://images.unsplash.com/photo-1547970810-dc1eac37d174?auto=format&fit=crop&w=1200&q=80",
    description:
      "Explore the endless plains of the Serengeti and stand at the foot of Mount Kilimanjaro.",
    price: 152000,
    category: "international",
  },
  {
    id: 9,
    name: "Iceland",
    country: "Iceland",
    image:
      "https://images.unsplash.com/photo-1476610182048-b716b8518aae?auto=format&fit=crop&w=1200&q=80",
    description:
      "Chase waterfalls, glaciers and the Northern Lights across Iceland's otherworldly landscapes.",
    price: 185000,
    category: "international",
  },
  {
    id: 10,
    name: "Sri Lanka",
    country: "Sri Lanka",
    image:
      "https://images.unsplash.com/photo-1546708973-b339540b5162?auto=format&fit=crop&w=1200&q=80",
    description:
      "Rolling tea plantations, ancient temples and golden coastlines make Sri Lanka a compact wonder.",
    price: 52000,
    category: "international",
  },
];

export const indiaDestinations = destinations.filter(
  (d) => d.category === "india"
);

export const internationalDestinations = destinations.filter(
  (d) => d.category === "international"
);

export function getDestinationById(id) {
  return destinations.find((d) => d.id === Number(id));
}
