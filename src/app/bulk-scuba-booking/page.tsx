import type { Metadata } from "next";
import Link from "next/link";
import { businessFacts } from "@/data/business-facts";
import { BUSINESS_REF } from "@/lib/business-schema";

export const metadata: Metadata = {
  title: "Group & Bulk Scuba Diving Murudeshwar: Boat & Trip Plans",
  description:
    "Organizing a group dive trip to Netrani Island? Dedicated boat charters and coordinated dive logistics for families, colleges, offices, and friend groups.",
  keywords: [
    "bulk scuba booking murudeshwar",
    "group scuba diving murudeshwara",
    "corporate scuba diving netrani",
    "college trip scuba diving murudeshwar",
    "netrani group dive packages",
    "murudeshwar family scuba booking",
    "group tour netrani island scuba",
  ],
  alternates: {
    canonical: "https://www.murudeshwarscubadive.in/bulk-scuba-booking",
  },
  openGraph: {
    title: "Group & Bulk Scuba Diving Murudeshwar: Boat & Trip Plans",
    description:
      "Organizing a group dive trip to Netrani Island? Dedicated boat charters and coordinated dive logistics for families, colleges, offices, and friend groups.",
    url: "https://www.murudeshwarscubadive.in/bulk-scuba-booking",
    siteName: "Murudeshwar Scuba Dive",
    images: [
      {
        url: "/images/group-divers.webp",
        width: 1200,
        height: 630,
        alt: "Group and corporate scuba diving expeditions at Netrani Island, Murudeshwar",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Group & Bulk Scuba Bookings Murudeshwar",
    description:
      "Dedicated boat charters, coordinated rotations, and direct group logistics for Netrani Island scuba diving.",
    images: ["/images/group-divers.webp"],
  },
};

const GROUP_PRICE_ON_REQUEST =
  "We quote group prices on request. Send us your group size and preferred date.";

export default function BulkBooking() {
  const groupPriceCopy = businessFacts.groupPrice ?? GROUP_PRICE_ON_REQUEST;

  const corporateBenefits = [
    {
      title: "Group Quotes on Request",
      desc: "We prepare clear written per-person quotes based on your group size, preferred date, non-diver seats, and boat capacity.",
    },
    {
      title: "Exclusive Boat Charters",
      desc: "We can allocate a dedicated dive boat for larger batches so your group departs, dives, and returns to Murudeshwar beach together.",
    },
    {
      title: "Coordinated Ocean Excursions",
      desc: "We organize staggered 1:1 instructor dive rotations alongside surface snorkeling and underwater photo coverage so nobody waits around without support.",
    },
  ];

  const groupTypes = [
    {
      title: "Families & Multi-Generation Trips",
      desc: "Travelling with elders, teenagers, and non-swimmers? Participants aged 10 to 60 who clear basic medical screening can enjoy guided 1:1 scuba dives up to 12 metres, while non-diving relatives stay comfortably on board to cruise and watch the reef from the surface.",
    },
    {
      title: "Office Teams & Corporate Offsites",
      desc: "We help HR teams and outing organizers plan structured half-day Netrani Island expeditions with single-point coordination, morning reporting briefings at Temple Main Road, and coordinated dive schedules so your whole team returns together on time.",
    },
    {
      title: "College Batches & Student Clubs",
      desc: "For university clubs, alumni reunions, and hostel groups, we divide large headcounts into managed water batches, pair every beginner with a dedicated dive guide, and keep boat manifests simple and organized.",
    },
    {
      title: "Friend Groups & Celebration Trips",
      desc: "Whether it is a birthday weekend, bachelor trip, or coastal road trip from Bengaluru, we coordinate everyone on the same morning boat sailing 19 km offshore to Netrani Island with underwater photos and videos captured for each diver.",
    },
  ];

  const bookingSteps = [
    {
      step: "01",
      title: "Share Your Group Details",
      desc: "Call or WhatsApp us with your preferred date, approximate headcount, split between scuba divers and non-diving companions, and whether you prefer a standard or private boat.",
    },
    {
      step: "02",
      title: "Confirm Eligibility & Package Mix",
      desc: `We verify age eligibility (10 to 60 years for scuba), collect any medical questions in advance, and provide a tailored quote. ${groupPriceCopy}`,
    },
    {
      step: "03",
      title: "Lock Boats & Instructor Slots",
      desc: "Once your group confirms the quote and deposit arrangement, we reserve your morning boat seats and assign dedicated 1:1 instructors for each rotation.",
    },
    {
      step: "04",
      title: "Morning Check-In at Murudeshwar",
      desc: "Your group meets our team on Temple Main Road for medical form completion, gear fitting, and a unified group safety briefing before boarding for the 19 km crossing to Netrani Island.",
    },
  ];

  const groupSizes = [
    {
      size: "6 – 9 Guests",
      label: "Small Family & Friend Groups",
      details:
        "Ideal for close-knit family outings and road-trip crews. We keep your whole group on the same scheduled morning boat, run back-to-back 1:1 guided dives up to 12 metres, and provide combined logistics support.",
    },
    {
      size: "10 – 20 Guests",
      label: "College Batches & Mid-Size Teams",
      details:
        "Eligible for dedicated rotation planning and private boat charter availability depending on date and sea schedule. We assign multiple instructors so pairs enter the water smoothly without long delays.",
    },
    {
      size: "21+ Guests",
      label: "Corporate Retreats & Large Organizations",
      details:
        "For larger batches, we coordinate multi-boat or staggered morning departures, consolidated attendance manifests, and dedicated shore support from check-in until everyone returns safely to Murudeshwar beach.",
    },
  ];

  const faqs = [
    {
      q: "What group sizes can we book directly with you?",
      a: "We handle everything from small family gatherings of 6 guests to college trips and corporate teams of 20 or more participants. For 10 or more people, we also check dedicated boat availability based on your travel date.",
    },
    {
      q: "How does pricing work for group scuba bookings?",
      a: groupPriceCopy,
    },
    {
      q: "Can non-swimmers and non-divers join the same boat?",
      a: "Yes. We welcome non-swimmers aged 10 to 60 for 1:1 guided scuba dives (subject to medical screening), and non-diving family members or friends can join on companion boat seats so the entire group stays together.",
    },
    {
      q: "How far in advance should a large group reserve?",
      a: "Because all Netrani Island dives run on morning boat schedules during the October to May season, we recommend contacting us at least 5 to 10 days ahead for weekends and holidays so we can lock enough boats and instructors.",
    },
  ];

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": "https://www.murudeshwarscubadive.in/bulk-scuba-booking/#webpage",
      "url": "https://www.murudeshwarscubadive.in/bulk-scuba-booking",
      "name": "Group & Bulk Scuba Diving in Murudeshwar: College & Corporate Packages",
      "description": "Organizing a group dive trip to Netrani Island? Dedicated boat charters and coordinated dive logistics for families, colleges, offices, and friend groups.",
      "about": BUSINESS_REF,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": faqs.map((item) => ({
        "@type": "Question",
        "name": item.q,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": item.a,
        },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.murudeshwarscubadive.in",
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Bulk Scuba Booking",
          "item": "https://www.murudeshwarscubadive.in/bulk-scuba-booking",
        },
      ],
    },
  ];

  return (
    <main className="min-h-screen bg-[#00111F] text-white font-sans overflow-x-hidden pt-28">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      {/* Header */}
      <section className="pt-24 pb-16 px-6 relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-[#00D4FF]/5 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="max-w-4xl mx-auto text-center space-y-4 relative z-10">
          <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2 rounded-full mb-2 text-[#00D4FF] font-bold text-xs uppercase tracking-widest font-display">
            Group Excursions
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-white uppercase tracking-tight font-display">
            Group &amp; Bulk Bookings
          </h1>
          <p className="text-base md:text-lg text-gray-400 max-w-2xl mx-auto font-medium leading-relaxed">
            We organize custom group itineraries, private boat charter options, and coordinated Netrani Island scuba sessions for families, office teams, college batches, and friend groups.
          </p>
        </div>
      </section>

      <section className="pb-24 px-6 relative z-10">
        <div className="max-w-5xl mx-auto space-y-16">
          {/* Benefits Grid */}
          <div className="grid md:grid-cols-3 gap-6">
            {corporateBenefits.map((item, idx) => (
              <div
                key={idx}
                className="glass-panel border border-white/10 rounded-2xl p-6 md:p-8 hover:border-[#00D4FF]/25 hover:bg-white/[0.04] transition-all duration-300 shadow-2xl space-y-3"
              >
                <h2 className="text-lg font-bold text-white font-display leading-tight">
                  {item.title}
                </h2>
                <p className="text-xs text-gray-300 leading-relaxed font-medium">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Who It Is For */}
          <div className="space-y-8">
            <div className="text-center max-w-2xl mx-auto space-y-3">
              <h2 className="text-2xl md:text-3xl font-black uppercase text-white font-display tracking-tight">
                Who We Host on Group Trips
              </h2>
              <p className="text-sm text-gray-400 font-medium leading-relaxed">
                Every boat sails from Murudeshwar across the 19 km sea crossing to Netrani Island, where our instructors guide each diver one-on-one up to a maximum depth of 12 metres.
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              {groupTypes.map((group, idx) => (
                <div
                  key={idx}
                  className="glass-panel border border-white/10 rounded-2xl p-6 md:p-8 space-y-3"
                >
                  <h3 className="text-lg font-bold text-[#00D4FF] font-display">
                    {group.title}
                  </h3>
                  <p className="text-sm text-gray-300 leading-relaxed">
                    {group.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* How Group Booking Works */}
          <div className="space-y-8">
            <div className="text-center max-w-2xl mx-auto space-y-3">
              <h2 className="text-2xl md:text-3xl font-black uppercase text-white font-display tracking-tight">
                How Group Booking Works
              </h2>
              <p className="text-sm text-gray-400 font-medium leading-relaxed">
                We keep group planning straightforward from your first enquiry to morning boarding on Murudeshwar beach.
              </p>
            </div>
            <div className="grid md:grid-cols-4 gap-5">
              {bookingSteps.map((item) => (
                <div
                  key={item.step}
                  className="glass-panel border border-white/10 rounded-2xl p-6 space-y-3"
                >
                  <span className="inline-block text-xs font-black tracking-widest text-[#00D4FF] font-display">
                    STEP {item.step}
                  </span>
                  <h3 className="text-base font-bold text-white font-display">
                    {item.title}
                  </h3>
                  <p className="text-xs text-gray-300 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Group Size Options */}
          <div className="space-y-8">
            <div className="text-center max-w-2xl mx-auto space-y-3">
              <h2 className="text-2xl md:text-3xl font-black uppercase text-white font-display tracking-tight">
                Group Size &amp; Boat Coordination
              </h2>
              <p className="text-sm text-gray-400 font-medium leading-relaxed">
                We scale instructors, scuba gear sets, and boat capacity around your group count so everyone dives safely in morning sea conditions.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {groupSizes.map((tier, idx) => (
                <div
                  key={idx}
                  className="glass-panel border border-white/10 rounded-2xl p-6 md:p-8 space-y-3"
                >
                  <p className="text-xs font-bold uppercase tracking-widest text-[#00D4FF] font-display">
                    {tier.size}
                  </p>
                  <h3 className="text-lg font-bold text-white font-display">
                    {tier.label}
                  </h3>
                  <p className="text-sm text-gray-300 leading-relaxed">
                    {tier.details}
                  </p>
                  {businessFacts.groupPrice && (
                    <p className="text-xs font-bold text-[#00D4FF]">
                      {businessFacts.groupPrice}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Group FAQ */}
          <div className="space-y-6">
            <h2 className="text-2xl md:text-3xl font-black uppercase text-white font-display tracking-tight text-center">
              Group Booking Questions
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {faqs.map((faq, idx) => (
                <div
                  key={idx}
                  className="glass-panel border border-white/10 rounded-2xl p-6 space-y-2"
                >
                  <h3 className="text-base font-bold text-white font-display">
                    {faq.q}
                  </h3>
                  <p className="text-sm text-gray-300 leading-relaxed">
                    {faq.a}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Contact Group Box */}
          <div className="bg-gradient-to-br from-[#002B5B] to-[#00111F] border border-white/10 rounded-3xl p-8 md:p-12 text-center space-y-6 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#00D4FF]/5 rounded-full blur-[80px] pointer-events-none"></div>
            <h2 className="text-2xl md:text-3xl font-black uppercase text-white font-display tracking-tight border-b border-white/5 pb-3">
              Request A Custom Group Quote
            </h2>
            <p className="text-gray-300 leading-relaxed font-medium text-sm md:text-base max-w-2xl mx-auto">
              Planning a Netrani Island trip with your family, college batch, office team, or friend group? {groupPriceCopy} You can also review our{" "}
              <Link href="/netrani-scuba-diving" className="text-[#00D4FF] underline hover:text-white">
                full Netrani scuba package details
              </Link>{" "}
              or our{" "}
              <Link href="/blog/murudeshwar-scuba-diving-with-family" className="text-[#00D4FF] underline hover:text-white">
                family diving guide
              </Link>{" "}
              before enquiring.
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-4 text-xs font-bold uppercase tracking-widest font-display">
              <a
                href="tel:+917829975777"
                className="w-full sm:w-auto bg-[#00D4FF] text-black py-4 px-8 rounded-full hover:bg-[#80e9ff] transition-all hover:scale-105 shadow-[0_0_15px_rgba(0,212,255,0.2)]"
              >
                Call Us Now
              </a>
              <a
                href="https://wa.me/917406329777?text=Hi%2C%20I%20want%20to%20plan%20a%20group%20scuba%20booking%20for%20our%20trip.%20Please%20share%20group%20availability."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto border border-white/20 bg-white/5 text-white py-4 px-8 rounded-full hover:bg-white hover:text-black transition-all hover:scale-105"
              >
                WhatsApp Our Team
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
