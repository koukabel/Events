
const initialEvents = [
  {
    id: 1,
    title: "Paris Tech Summit 2026",
    category: "Technology",
    date: "2026-12-12",
    time: "09:00",
    location: "Paris",
    venue: "Palais des Congrès",
    price: 49,
    capacity: 300,
    registered: 184,
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1200",
    description: "Join developers, founders and technology enthusiasts for a day of innovation, networking and inspiring talks.",
    organizer: "Tech Community France",
    duration: "1 day"
  },
  {
    id: 2,
    title: "Creative Minds Festival",
    category: "Art & Culture",
    date: "2026-12-18",
    time: "14:00",
    location: "Lyon",
    venue: "Halle Tony Garnier",
    price: 25,
    capacity: 500,
    registered: 320,
    image: "https://images.unsplash.com/photo-1506157786151-b8491531f063?w=1200",
    description: "A celebration of creativity, design, music and art.",
    organizer: "Creative Studio",
    duration: "2 days"
  },
  {
    id: 3,
    title: "The Startup Experience",
    category: "Business",
    date: "2027-01-09",
    time: "10:00",
    location: "Lille",
    venue: "EuraTechnologies",
    price: 35,
    capacity: 200,
    registered: 120,
    image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=1200",
    description: "An event for entrepreneurs, founders and people building the next generation of businesses.",
    organizer: "Startup France",
    duration: "1 day"
  },
  {
    id: 4,
    title: "Electronic Nights",
    category: "Music",
    date: "2027-01-15",
    time: "20:00",
    location: "Paris",
    venue: "La Villette",
    price: 20,
    capacity: 800,
    registered: 650,
    image: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=1200",
    description: "An unforgettable night featuring electronic music and live performances.",
    organizer: "Night Events",
    duration: "1 evening"
  },
  {
    id: 5,
    title: "Design & Innovation",
    category: "Technology",
    date: "2027-01-22",
    time: "09:30",
    location: "Bordeaux",
    venue: "Cité du Vin",
    price: 0,
    capacity: 150,
    registered: 75,
    image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1200",
    description: "Explore the future of design, user experience and digital innovation.",
    organizer: "Design Collective",
    duration: "1 day"
  },
  {
    id: 6,
    title: "Summer Music Festival",
    category: "Music",
    date: "2027-02-10",
    time: "16:00",
    location: "Marseille",
    venue: "Parc Borély",
    price: 59,
    capacity: 1200,
    registered: 900,
    image: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=1200",
    description: "Celebrate music with an incredible lineup of artists.",
    organizer: "Festival Group",
    duration: "2 days"
  }
];

function loadEvents() {
  const savedEvents = localStorage.getItem("evently_events");

  if (savedEvents) {
    try {
      const parsed = JSON.parse(savedEvents);

      if (Array.isArray(parsed)) {
        return parsed;
      }
    } catch (error) {
      console.error("Could not load saved events:", error);
    }
  }

  localStorage.setItem(
    "evently_events",
    JSON.stringify(initialEvents)
  );

  return [...initialEvents];
}

let events = loadEvents();

function saveEvents() {
  localStorage.setItem("evently_events", JSON.stringify(events));
}
