export interface Review {
  id: number
  initials: string
  name: string
  handle: string
  text: string
}

export const reviews: Review[] = [
  {
    id: 1,
    initials: "AK",
    name: "Alex Kim",
    handle: "@alexkim",
    text: "Been using @ScheduleCal for a month now. Absolute game changer for my consulting business. Booked 15 new clients last week!",
  },
  {
    id: 2,
    initials: "JL",
    name: "Jordan Lee",
    handle: "@jordanlee",
    text: "Switched from Calendly to ScheduleCal.com. Same features, open source, way better price. No brainer.",
  },
  {
    id: 3,
    initials: "SP",
    name: "Sam Patel",
    handle: "@sampatel",
    text: "The routing features are incredible. Our sales team routes leads automatically. 🚀",
  },
  {
    id: 4,
    initials: "CW",
    name: "Chris Wong",
    handle: "@chriswong",
    text: "ScheduleCal.com + Zapier = match made in heaven. My workflow is fully automated now.",
  },
  {
    id: 5,
    initials: "TS",
    name: "Taylor Swift",
    handle: "@taylorswift",
    text: "Okay this scheduling tool is actually brilliant. Finally something that just works.",
  },
  {
    id: 6,
    initials: "MC",
    name: "Morgan Chen",
    handle: "@morganchen",
    text: "The embeddable booking widget is so clean. Clients love it. Highly recommend!",
  },
  {
    id: 7,
    initials: "RB",
    name: "Riley Brown",
    handle: "@rileybrown",
    text: "As a freelancer, ScheduleCal.com saves me 5+ hours/week on scheduling. Worth every penny.",
  },
  {
    id: 8,
    initials: "CM",
    name: "Casey Miller",
    handle: "@caseymiller",
    text: "The team behind ScheduleCal.com is incredible. They actually listen to the community. Big fan.",
  },
]
