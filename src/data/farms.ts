export interface Farm {
  id: string;
  name: string;
  location: string;
  since: number;
  practice: string;
  emoji: string;
}

export const farms: Record<string, Farm> = {
  greenvalley: {
    id: "greenvalley",
    name: "Green Valley Farms",
    location: "Nashik, Maharashtra",
    since: 1998,
    practice: "Certified organic · No chemical pesticides",
    emoji: "🌄",
  },
  sunfields: {
    id: "sunfields",
    name: "Sunfields Collective",
    location: "Kolar, Karnataka",
    since: 2011,
    practice: "Natural farming · Rain-fed",
    emoji: "🌅",
  },
  riverbend: {
    id: "riverbend",
    name: "Riverbend Orchards",
    location: "Ratnagiri, Maharashtra",
    since: 2004,
    practice: "Chemical-free · Hand-harvested",
    emoji: "🏞️",
  },
  meadowmilk: {
    id: "meadowmilk",
    name: "Meadow & Co. Dairy",
    location: "Anand, Gujarat",
    since: 1989,
    practice: "Grass-fed · Free-range",
    emoji: "🐄",
  },
};
