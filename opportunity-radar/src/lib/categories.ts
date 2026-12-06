import type { Category } from "./types";

export const CATEGORIES: Category[] = [
  {
    slug: "internships",
    name: "Internships",
    description: "Paid, unpaid, remote, government and private-sector internships.",
    examples: ["Paid", "Unpaid", "Remote", "Government"],
  },
  {
    slug: "competitions",
    name: "Cybersecurity Competitions",
    description: "CTFs, national and international contests, university events and quizzes.",
    examples: ["CTF", "National", "International", "Quizzes"],
  },
  {
    slug: "events",
    name: "Events & Conferences",
    description: "Conferences, hackathons, summits, college and industry events.",
    examples: ["Conferences", "Hackathons", "Summits", "Tech fests"],
  },
  {
    slug: "workshops",
    name: "Workshops & Training",
    description: "Free and paid workshops, online training, practical sessions and bootcamps.",
    examples: ["Free", "Paid", "Online", "Bootcamps"],
  },
  {
    slug: "certifications",
    name: "Certifications",
    description: "Free, paid, student and industry-recognized certification programs.",
    examples: ["Free", "Paid", "Student", "Industry"],
  },
  {
    slug: "scholarships",
    name: "Scholarships & Programs",
    description: "Scholarships, fellowships, student development and government initiatives.",
    examples: ["Scholarships", "Fellowships", "Government"],
  },
  {
    slug: "other",
    name: "Other Opportunities",
    description: "Research, open source, bug bounty learning, mentorship, ambassadors and communities.",
    examples: ["Research", "Open source", "Mentorship", "Communities"],
  },
];

export function getCategory(slug: string) {
  return CATEGORIES.find((c) => c.slug === slug);
}
