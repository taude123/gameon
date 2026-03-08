export type Futsal = {
  id: string
  name: string
  area: string
  city: string
  pricePerHour: number
  rating: number
  image: string
  features: string[]
  nextAvailable: string
}

export const futsals: Futsal[] = [
  {
    id: "jawalakhel-arena",
    name: "Jawalakhel Futsal Arena",
    area: "Jawalakhel",
    city: "Lalitpur",
    pricePerHour: 1800,
    rating: 4.6,
    image: "/images/futsal-1.jpg",
    features: ["Parking", "Lights", "Changing room"],
    nextAvailable: "Today 6:00 PM"
  },
  {
    id: "satdobato-sports",
    name: "Satdobato Sports Futsal",
    area: "Satdobato",
    city: "Lalitpur",
    pricePerHour: 2000,
    rating: 4.4,
    image: "/images/futsal-2.jpg",
    features: ["Cafeteria", "Lights", "Locker"],
    nextAvailable: "Today 7:00 PM"
  },
  {
    id: "imadol-kickoff",
    name: "Imadol Kickoff Futsal",
    area: "Imadol",
    city: "Lalitpur",
    pricePerHour: 1600,
    rating: 4.2,
    image: "/images/futsal-3.jpg",
    features: ["Parking", "Lights"],
    nextAvailable: "Tomorrow 5:00 PM"
  },
  {
    id: "patan-goalzone",
    name: "Patan GoalZone",
    area: "Patan",
    city: "Lalitpur",
    pricePerHour: 2200,
    rating: 4.7,
    image: "/images/futsal-4.jpg",
    features: ["Showers", "Lights", "Changing room"],
    nextAvailable: "Today 8:00 PM"
  }
]
