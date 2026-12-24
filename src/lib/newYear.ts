// New Year 2027 campaign: dates, packages and enquiry messages for the
// /new-year-2027 landing page.
export const newYear = {
  path: "/new-year-2027",
  dates: "Check-in 31 Dec 2026 · Check-out 2 Jan 2027",
  message: "Hi, I want to book the New Year 2027 package",

  packages: [
    {
      name: "Luxury Suite with Mountain View",
      blurb:
        "Mountain views from your room, with the valley below and the hills beyond.",
      priceINR: 24999,
      image: "/media/mountain-view/2.jpg",
      alt: "Bedroom of the suite with mountain view at The Barns Resort, Bhimtal",
      featured: false,
    },
    {
      name: "Luxury Suite with Private Balcony",
      blurb:
        "Your own balcony with a mountain view, a quiet place for the morning chai.",
      priceINR: 26999,
      image: "/media/suite-balcony/1.jpg",
      alt: "Bedroom of the suite with private balcony beneath a pitched timber ceiling",
      featured: true,
    },
    {
      name: "Family Suite",
      blurb:
        "Space for the whole family, with room to spread out after the bonfire.",
      priceINR: 32999,
      image: "/media/family-attic/2.jpg",
      alt: "Sunset over the hills from a balcony at The Barns Resort, Bhimtal",
      featured: false,
    },
  ],

  inclusions: [
    { item: "DJ party", note: "31st night" },
    { item: "Bonfire", note: "Under the stars" },
    { item: "Gala dinner", note: "Included" },
    { item: "Dinner and breakfast", note: "Included" },
    { item: "2 snacks and soft drinks", note: "Included" },
  ],
} as const;
