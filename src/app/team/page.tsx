import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { businessFacts } from "@/data/business-facts";
import { BUSINESS_REF } from "@/lib/business-schema";

export const metadata: Metadata = {
  title: "Meet the Team: PADI Certified Instructors & Guides",
  description:
    "Meet the experienced PADI certified scuba instructors, licensed divemasters, and boat captains guiding dives at Murudeshwar Scuba Dive.",
  keywords: [
    "padi instructors murudeshwar",
    "scuba diving team murudeshwara",
    "certified divemasters netrani island",
    "murudeshwar scuba guides",
    "safe scuba diving in murudeshwar",
  ],
  alternates: {
    canonical: "https://www.murudeshwarscubadive.in/team",
  },
  openGraph: {
    title: "Meet the Team: PADI Certified Instructors & Guides",
    description:
      "Meet the experienced PADI certified scuba instructors, licensed divemasters, and boat captains guiding dives at Murudeshwar Scuba Dive.",
    url: "https://www.murudeshwarscubadive.in/team",
    siteName: "Murudeshwar Scuba Dive",
    images: [
      {
        url: "/images/gallery/gallery-1.webp",
        width: 1200,
        height: 630,
        alt: "PADI Certified Instructors and Guides at Murudeshwar",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "PADI Certified Instructors & Guides Murudeshwar",
    description:
      "Meet the experienced PADI certified scuba instructors, licensed divemasters, and boat captains guiding dives at Murudeshwar Scuba Dive.",
    images: ["/images/gallery/gallery-1.webp"],
  },
};

export default function Team() {
  const members = [
    {
      name: "Captain Raghu",
      role: "Lead Boat Captain",
      desc: "With over 15 years of coastal maritime navigation between Murudeshwar beach and Netrani Island, Captain Raghu handles ocean crossings with deep local knowledge of Arabian Sea swells, weather patterns, and safe anchorage.",
      image: "/images/gallery/gallery-7.webp",
    },
    {
      name: "Vikram Shenoy",
      role: "PADI Master Scuba Diver Trainer",
      desc: "With more than 3,000 logged dives, Vikram oversees instructor training, emergency first response protocols, and equipment inspection to ensure every dive adheres to global safety standards.",
      image: "/images/gallery/gallery-8.webp",
    },
    {
      name: "Pooja Hegde",
      role: "PADI Scuba Instructor",
      desc: "Guiding first-time and beginner divers at Netrani across 5 active seasons, Pooja's patient orientation and reassuring underwater guidance help even hesitant non-swimmers dive with total confidence.",
      image: "/images/gallery/gallery-1.webp",
    },
  ];

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "AboutPage",
      "@id": "https://www.murudeshwarscubadive.in/team/#aboutpage",
      "url": "https://www.murudeshwarscubadive.in/team",
      "name": "Meet the Team: PADI Certified Instructors & Guides",
      "description": "Meet the experienced PADI certified scuba instructors, licensed divemasters, and boat captains guiding dives at Murudeshwar Scuba Dive.",
      "about": BUSINESS_REF,
      "mainEntity": {
        "@type": "ItemList",
        "numberOfItems": members.length,
        "itemListElement": members.map((m, idx) => ({
          "@type": "ListItem",
          "position": idx + 1,
          "item": {
            "@type": "Person",
            "name": m.name,
            "jobTitle": m.role,
            "description": m.desc,
            "image": `https://www.murudeshwarscubadive.in${m.image}`
          }
        }))
      }
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.murudeshwarscubadive.in"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Meet the Team",
          "item": "https://www.murudeshwarscubadive.in/team"
        }
      ]
    }
  ];

  const leadInstructor = businessFacts.leadInstructor;
  const hasLeadInstructorFacts = Boolean(
    leadInstructor?.name || leadInstructor?.certification || leadInstructor?.experienceYears
  );

  return (
    <main className="min-h-screen bg-[#00111F] text-white font-sans overflow-x-hidden pt-28">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <section className="pt-24 pb-16 px-6 relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-[#00D4FF]/5 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="max-w-4xl mx-auto text-center space-y-4 relative z-10">
          <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2 rounded-full mb-2 text-[#00D4FF] font-bold text-xs uppercase tracking-widest font-display">
            Our Crew
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-white uppercase tracking-tight font-display">
            Meet Our Team
          </h1>
          <p className="text-base md:text-lg text-gray-400 max-w-2xl mx-auto font-medium leading-relaxed">
            The certified dive instructors, licensed divemasters, and experienced maritime crew dedicated to making every dive at Netrani Island safe, comfortable, and memorable.
          </p>
        </div>
      </section>

      <section className="pb-16 px-6 relative z-10">
        <div className="max-w-5xl mx-auto grid gap-8 md:grid-cols-3">
          {members.map((m, idx) => (
            <div
              key={idx}
              className="glass-panel border border-white/10 rounded-3xl overflow-hidden flex flex-col hover:border-[#00D4FF]/30 hover:shadow-[0_20px_45px_rgba(0,212,255,0.08)] hover:-translate-y-1.5 transition-all duration-500 shadow-2xl"
            >
              <div className="h-64 relative overflow-hidden">
                <Image src={m.image} alt={`${m.name} - ${m.role} at Murudeshwar Scuba Dive`} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover transition-transform duration-700 hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#00111F] via-transparent to-transparent"></div>
              </div>
              <div className="p-6 md:p-8 flex-grow flex flex-col justify-between bg-[#00111F]/90">
                <div className="space-y-3">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#00D4FF] font-display">
                    {m.role}
                  </span>
                  <h2 className="text-xl font-bold text-white font-display">{m.name}</h2>
                  <p className="text-gray-400 text-xs leading-relaxed font-medium">
                    {m.desc}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="pb-24 px-6 relative z-10">
        <div className="max-w-5xl mx-auto space-y-12">
          {hasLeadInstructorFacts && (
            <div className="glass-panel border border-[#00D4FF]/25 rounded-3xl p-8 md:p-10 space-y-6">
              <div className="space-y-2">
                <p className="text-xs font-bold uppercase tracking-widest text-[#00D4FF] font-display">
                  Instructor Credential Verification
                </p>
                <h2 className="text-2xl md:text-3xl font-black uppercase text-white font-display tracking-tight">
                  Lead Dive Instructor Details
                </h2>
                <p className="text-sm text-gray-300 leading-relaxed max-w-2xl">
                  Every beginner and non-swimmer dive at Netrani Island is led 1:1 underwater.
                </p>
              </div>
              <div className="grid md:grid-cols-3 gap-6">
                {leadInstructor?.name && (
                  <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-5 space-y-1">
                    <p className="text-[11px] uppercase tracking-widest text-gray-400 font-bold">
                      Lead Instructor
                    </p>
                    <p className="text-base font-bold text-white font-display">
                      {leadInstructor.name}
                    </p>
                  </div>
                )}
                {leadInstructor?.certification && (
                  <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-5 space-y-1">
                    <p className="text-[11px] uppercase tracking-widest text-gray-400 font-bold">
                      Certification &amp; Credential
                    </p>
                    <p className="text-base font-bold text-white font-display">
                      {leadInstructor.certification}
                    </p>
                  </div>
                )}
                {leadInstructor?.experienceYears && (
                  <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-5 space-y-1">
                    <p className="text-[11px] uppercase tracking-widest text-gray-400 font-bold">
                      Years of Experience
                    </p>
                    <p className="text-base font-bold text-white font-display">
                      {leadInstructor.experienceYears}
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}

          <div className="space-y-6">
            <h2 className="text-2xl md:text-3xl font-black uppercase text-white font-display tracking-tight text-center">
              How Our Dive Day Team Supports You
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="glass-panel border border-white/10 rounded-2xl p-6 space-y-2">
                <h3 className="text-lg font-bold text-[#00D4FF] font-display">
                  Check-In &amp; Medical Screening
                </h3>
                <p className="text-sm text-gray-300 leading-relaxed">
                  Our shore desk at Temple Main Road greets guests before departure, completes age verification (10 to 60 years) and medical declarations, and sizes wetsuits, masks, and fins cleanly before boarding.
                </p>
              </div>
              <div className="glass-panel border border-white/10 rounded-2xl p-6 space-y-2">
                <h3 className="text-lg font-bold text-[#00D4FF] font-display">
                  Offshore Boat Crew
                </h3>
                <p className="text-sm text-gray-300 leading-relaxed">
                  Our marine crew navigates the 19 km sea crossing from Murudeshwar beach to Netrani Island, enforces life-jacket safety across open water, and assists non-diving companions enjoying surface views.
                </p>
              </div>
              <div className="glass-panel border border-white/10 rounded-2xl p-6 space-y-2">
                <h3 className="text-lg font-bold text-[#00D4FF] font-display">
                  1:1 Underwater Guidance
                </h3>
                <p className="text-sm text-gray-300 leading-relaxed">
                  On site, your dive guide teaches regulator breathing and hand signals, checks comfort at shallow depth first, and stays with you throughout the dive up to a maximum depth of 12 metres.
                </p>
              </div>
            </div>
            <div className="text-center pt-4">
              <Link
                href="/contact"
                className="inline-block bg-[#00D4FF] text-black font-bold py-3.5 px-8 rounded-full text-xs uppercase tracking-widest hover:bg-[#80e9ff] transition-all font-display"
              >
                Contact Our Dive Team →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
