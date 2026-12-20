import type { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "Beginner Scuba Diving in Murudeshwar | Murudeshwar Scuba Dive",
  description:
    "Experience beginner scuba diving at Netrani Island, Murudeshwar from ₹3,500 with 1:1 certified instructor guidance for non-swimmers and free HD media.",
  keywords: [
    "Beginner scuba diving in Murudeshwar",
    "Scuba diving for non swimmers",
    "Murudeshwar scuba diving",
    "intro scuba diving murudeshwar",
    "try scuba dive murudeshwara",
    "beginner scuba diving murudeshwar",
    "netrani island try dive",
    "first time scuba diving murudeshwar",
    "netrani beginner scuba package",
    "murudeshwara scuba booking",
    "scuba dive for non swimmers murudeshwar",
    "murudeshwar intro dive cost",
    "scuba diving karnataka beginners",
  ],
  alternates: {
    canonical: "https://www.murudeshwarscubadive.in/intro-scuba-diving",
  },
  openGraph: {
    title: "Beginner Scuba Diving in Murudeshwar | Murudeshwar Scuba Dive",
    description:
      "Experience beginner scuba diving at Netrani Island, Murudeshwar from ₹3,500 with 1:1 certified instructor guidance for non-swimmers and free HD media.",
    url: "https://www.murudeshwarscubadive.in/intro-scuba-diving",
    siteName: "Murudeshwar Scuba Dive",
    images: [
      {
        url: "/images/group-divers.webp",
        width: 1200,
        height: 630,
        alt: "First-time divers enjoying beginner scuba diving at Netrani Island, Murudeshwar",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Beginner Scuba Diving Murudeshwar: Price & Info",
    description:
      "Beginner-friendly scuba diving package at Netrani Island, Murudeshwar starting at ₹3,500 with 1:1 guidance and free HD media.",
    images: ["/images/group-divers.webp"],
  },
};

export default function IntroScubaDiving() {
  redirect("/#packages");
}
