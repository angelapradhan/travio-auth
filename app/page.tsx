"use client";

import Link from "next/link";
import { useState } from "react";
import {
  Map,
  GitBranch,
  Bell,
  ShieldCheck,
  Users,
  AlertTriangle,
  Clock,
  Check,
  ArrowRight,
  Compass,
  Navigation,
  CheckCircle2,
  X,
} from "lucide-react";

const FEATURES = [
  {
    icon: GitBranch,
    title: "Safer Route Suggestions",
    description:
      "Find alternative routes that avoid high-risk areas, floodplains, and unpaved steep slopes.",
  },
  {
    icon: Bell,
    title: "Real-Time Alerts",
    description:
      "Receive warnings when approaching active hazards with geofenced instant audio and visuals.",
  },
  {
    icon: Map,
    title: "Interactive Safety Map",
    description:
      "View floods, landslides, road blockages, and other hazards layered directly onto vector terrain.",
  },
  {
    icon: Users,
    title: "Community Reporting",
    description:
      "Report hazards and help other travelers stay informed with ranger-verified field telemetry.",
  },
];

type PopupKey = "landslide" | "blockage" | "flood" | "bypass" | null;

const POPUP_DETAILS: Record<
  Exclude<PopupKey, null>,
  {
    title: string;
    badge: string;
    badgeStyle: string;
    meta: string;
    description: string;
  }
> = {
  landslide: {
    title: "Landslide Risk — Upper Pass",
    badge: "Moderate Hazard",
    badgeStyle: "bg-amber-100 text-amber-800",
    meta: "Updated 4m ago · Ranger Verified",
    description:
      "Loose scree and slope runoff reported along Corridor 13. Reduce speed or take the ridge bypass.",
  },
  blockage: {
    title: "Road Blockage — Valley Cut",
    badge: "Active Closure",
    badgeStyle: "bg-orange-100 text-orange-800",
    meta: "Updated 9m ago · Civil Feed",
    description:
      "Single-lane clearance in progress. Heavy vehicles are advised to reroute via High Crest.",
  },
  flood: {
    title: "Flash Flood +1.8m",
    badge: "High Risk",
    badgeStyle: "bg-red-100 text-red-700",
    meta: "Updated 2m ago · Telemetry",
    description:
      "Water levels rising across the low gorge crossing. Avoid valley floor transit.",
  },
  bypass: {
    title: "Safe Bypass Zone",
    badge: "Recommended",
    badgeStyle: "bg-emerald-100 text-emerald-800",
    meta: "Safety Score: 94/100 · 3h 50m",
    description:
      "Dry paved high-ridge alignment with continuous cellular coverage and zero active alerts.",
  },
};

type RoutePopupKey = "valley" | "ridge" | null;

const ROUTE_POPUPS: Record<
  Exclude<RoutePopupKey, null>,
  {
    title: string;
    tag: string;
    tagStyle: string;
    summary: string;
  }
> = {
  valley: {
    title: "Valley Gorge (Fastest)",
    tag: "2 Hazards",
    tagStyle: "bg-red-100 text-red-700",
    summary: "3h 20m · Flash flood & rockfall risk near gorge crossing.",
  },
  ridge: {
    title: "High Crest Ridge (Safer Bypass)",
    tag: "Low Risk",
    tagStyle: "bg-emerald-100 text-emerald-800",
    summary: "3h 50m · Dry paved surface, 0 high-risk alerts, LTE active.",
  },
};

function HeroMapCard() {
  const [activePopup, setActivePopup] = useState<PopupKey>("bypass");

  return (
    <div className="relative rounded-2xl border border-[#e6e0d8] bg-[#eef2eb] overflow-hidden shadow-[0_14px_40px_rgba(31,28,24,0.08)] h-[360px] md:h-[400px]">
      <img
        src="/images/hero-map.png"
        alt="Valley Pass Safety Map"
        className="w-full h-full object-cover"
      />

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/20" />

      <div className="absolute top-3.5 inset-x-3.5 z-20 flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/95 backdrop-blur-sm border border-[#e6e0d8] text-[11px] font-medium text-[#1f1c18] shadow-xs">
          <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
          GPS Active Stream: Valley Pass · Corridors 12 to 14
        </span>
        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/95 backdrop-blur-sm border border-[#d6e7dc] text-[11px] font-semibold text-emerald-700 shadow-xs">
          <ShieldCheck className="h-3.5 w-3.5" />
          Active Safety Shield On
        </span>
      </div>

      <button
        type="button"
        onClick={() => setActivePopup("landslide")}
        className="absolute left-[51%] top-[44%] z-10 px-2.5 py-1 rounded-full bg-[#e67e22] hover:scale-105 text-white text-[11px] font-semibold shadow-md inline-flex items-center gap-1 transition cursor-pointer"
      >
        <AlertTriangle className="h-3 w-3" />
        Landslide Risk
      </button>

      <button
        type="button"
        onClick={() => setActivePopup("blockage")}
        className="absolute left-[41%] top-[53%] z-10 px-2.5 py-1 rounded-full bg-[#b45309] hover:scale-105 text-white text-[11px] font-semibold shadow-md inline-flex items-center gap-1 transition cursor-pointer"
      >
        <AlertTriangle className="h-3 w-3" />
        Road Blockage
      </button>

      <button
        type="button"
        onClick={() => setActivePopup("flood")}
        className="absolute left-[33%] top-[62%] z-10 px-2.5 py-1 rounded-full bg-[#dc2626] hover:scale-105 text-white text-[11px] font-semibold shadow-md inline-flex items-center gap-1 transition cursor-pointer"
      >
        Flash Flood +1.8m
      </button>

      <button
        type="button"
        onClick={() => setActivePopup("bypass")}
        className="absolute right-[14%] top-[68%] z-10 px-2.5 py-1 rounded-full bg-white/95 hover:scale-105 border border-[#d6e7dc] text-emerald-700 text-[11px] font-semibold shadow-sm inline-flex items-center gap-1 transition cursor-pointer"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
        Safe Bypass Zone
      </button>

      <div className="absolute bottom-3.5 left-3.5 z-20 w-[260px] sm:w-[295px] rounded-xl bg-white/95 backdrop-blur-md border border-[#e6e0d8] p-3.5 shadow-[0_10px_28px_rgba(31,28,24,0.16)]">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-emerald-700">
            <CheckCircle2 className="h-3.5 w-3.5" />
            Safer Bypass Recommended
          </span>
          <span className="px-2 py-0.5 rounded-md bg-[#f4f1ec] text-[10.5px] font-semibold text-[#1f1c18]">
            3h 50m
          </span>
        </div>

        <p className="mt-1 text-[14px] font-bold text-[#1f1c18]">
          Alpine Bypass Corridor
        </p>
        <p className="mt-0.5 text-[11.5px] text-[#5f584f] leading-snug">
          Safety Score:{" "}
          <span className="font-semibold text-emerald-700">94/100 (Safe)</span>{" "}
          · Continuous signal
        </p>
      </div>

      {activePopup && (
        <div className="hidden sm:block absolute bottom-3.5 right-3.5 z-20 w-[240px] rounded-xl bg-[#1f1c18]/95 text-white backdrop-blur-md p-3.5 shadow-[0_12px_30px_rgba(0,0,0,0.28)] border border-white/10">
          <div className="flex items-start justify-between gap-2">
            <span
              className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${POPUP_DETAILS[activePopup].badgeStyle}`}
            >
              {POPUP_DETAILS[activePopup].badge}
            </span>
            <button
              type="button"
              onClick={() => setActivePopup(null)}
              aria-label="Close popup"
              className="text-white/70 hover:text-white transition cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
          <p className="mt-2 text-[13px] font-semibold leading-snug">
            {POPUP_DETAILS[activePopup].title}
          </p>
          <p className="text-[10.5px] text-white/65 mt-0.5">
            {POPUP_DETAILS[activePopup].meta}
          </p>
          <p className="mt-1.5 text-[11.5px] text-white/85 leading-relaxed">
            {POPUP_DETAILS[activePopup].description}
          </p>
        </div>
      )}
    </div>
  );
}

function DualRouteMapCard() {
  const [selectedRoute, setSelectedRoute] = useState<RoutePopupKey>("ridge");

  return (
    <div className="lg:col-span-7 rounded-2xl border border-[#e6e0d8] bg-[#eef1eb] p-4 flex flex-col">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 text-[11px] font-medium text-[#5f584f]">
        <span>Interactive Dual-Route Visualizer</span>
        <div className="flex items-center gap-4">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#dc2626]" />
            Fastest (High Risk)
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#15803d]" />
            Safer Bypass
          </span>
        </div>
      </div>

      <div className="relative rounded-xl overflow-hidden flex-1 min-h-[280px] bg-[#e7ebe1] border border-[#dfe5d9]">
        <img
          src="/images/route-map.png"
          alt="Dual Route Comparison Map"
          className="w-full h-full object-cover"
        />

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />

        <button
          type="button"
          onClick={() => setSelectedRoute("valley")}
          className="absolute left-[22%] top-[44%] z-10 px-2.5 py-1 rounded-md bg-[#dc2626] hover:scale-105 text-white text-[10.5px] font-semibold shadow-md transition cursor-pointer"
        >
          ▲ Valley Floor Flash Flood
        </button>

        <button
          type="button"
          onClick={() => setSelectedRoute("ridge")}
          className="absolute right-[16%] bottom-[22%] z-10 px-2.5 py-1 rounded-full bg-white/95 hover:scale-105 border border-[#d6e7dc] text-emerald-700 text-[10.5px] font-semibold shadow-sm transition cursor-pointer"
        >
          ● Dry High-Ridge Paved
        </button>

        {selectedRoute && (
          <div className="absolute bottom-3 left-3 z-20 max-w-[290px] rounded-xl bg-white/95 backdrop-blur-md border border-[#e6e0d8] p-3 shadow-lg">
            <div className="flex items-center justify-between gap-2">
              <span
                className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${ROUTE_POPUPS[selectedRoute].tagStyle}`}
              >
                {ROUTE_POPUPS[selectedRoute].tag}
              </span>
              <button
                type="button"
                onClick={() => setSelectedRoute(null)}
                aria-label="Close route popup"
                className="text-[#6d665d] hover:text-[#1f1c18] cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
            <p className="mt-1.5 text-[12.5px] font-bold text-[#1f1c18]">
              {ROUTE_POPUPS[selectedRoute].title}
            </p>
            <p className="mt-0.5 text-[11px] text-[#5f584f] leading-snug">
              {ROUTE_POPUPS[selectedRoute].summary}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#fdfcfa] text-[#1f1c18] flex flex-col">
      <header className="sticky top-0 z-30 w-full bg-[#fdfcfa]/95 backdrop-blur-sm border-b border-[#ebe5dc]">
        <div className="max-w-[1180px] mx-auto px-6 h-[72px] flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="h-9 w-9 rounded-lg border border-[#e3ddd4] bg-white flex items-center justify-center overflow-hidden p-1">
              <img
                src="/images/logo.png"
                alt="Travio Logo"
                className="h-full w-full object-contain"
              />
            </div>
            <div>
              <p className="text-[15px] font-bold leading-tight text-[#1f1c18]">
                Travio
              </p>
              <p className="text-[11px] text-[#6d665d] leading-tight">
                Safe Travel Map &amp; Area Alerts
              </p>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-1.5 text-[13px] font-medium text-[#4f4840]">
            <Link
              href="/"
              className="px-3.5 py-1.5 rounded-lg bg-[#f2efea] text-[#1f1c18] font-semibold"
            >
              Home
            </Link>
            <a
              href="#map-preview"
              className="px-3.5 py-1.5 rounded-lg hover:bg-[#f2efea] transition"
            >
              Explore Map
            </a>
            <a
              href="#route-comparison"
              className="px-3.5 py-1.5 rounded-lg hover:bg-[#f2efea] transition"
            >
              Plan Route
            </a>
            <a
              href="#features"
              className="px-3.5 py-1.5 rounded-lg hover:bg-[#f2efea] transition"
            >
              Safety Alerts
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
            <Link
              href="/login"
              className="px-4 py-2 text-[13px] font-medium text-[#1f1c18] rounded-lg border border-[#e3ddd4] bg-white hover:bg-[#f5f2ed] transition"
            >
              Log In
            </Link>
            <Link
              href="/register"
              className="px-4 py-2 text-[13px] font-medium text-white rounded-lg bg-[#634832] hover:bg-[#4f3826] transition inline-flex items-center gap-1.5"
            >
              Get Started
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <section
          id="map-preview"
          className="max-w-[1180px] mx-auto px-6 pt-12 pb-16 md:pt-16 md:pb-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
        >
          <div className="lg:col-span-5">
            <h1 className="text-[42px] md:text-[52px] font-bold leading-[1.08] tracking-tight text-[#1f1c18]">
              Travel Smarter.
              <br />
              Travel Safer.
            </h1>
            <p className="mt-5 text-[15px] md:text-[16px] text-[#5f584f] leading-relaxed max-w-md">
              Plan your journey with confidence using real-time hazard alerts,
              safer route suggestions, and an interactive safety map.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/register"
                className="px-5 py-2.5 rounded-lg bg-[#634832] hover:bg-[#4f3826] text-white text-[13.5px] font-medium transition inline-flex items-center gap-2 shadow-xs"
              >
                <GitBranch className="h-4 w-4" />
                Plan a Safer Route
              </Link>
              <a
                href="#route-comparison"
                className="px-5 py-2.5 rounded-lg bg-white hover:bg-[#f5f2ed] text-[#1f1c18] border border-[#e3ddd4] text-[13.5px] font-medium transition inline-flex items-center gap-2"
              >
                Explore Safety Map
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <HeroMapCard />
          </div>
        </section>

        <section id="features" className="max-w-[1180px] mx-auto px-6 py-16">
          <div className="text-center max-w-xl mx-auto">
            <h2 className="text-[28px] md:text-[32px] font-bold tracking-tight text-[#1f1c18]">
              Know the Risk Before You Travel
            </h2>
            <p className="mt-2 text-[14px] text-[#6d665d]">
              Proactive corridor intelligence designed to keep you and your
              vehicle out of danger.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {FEATURES.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="rounded-xl border border-[#ebe5dc] bg-[#f7f4ef] p-6 flex flex-col gap-3 hover:border-[#d8d0c5] transition"
              >
                <div className="h-10 w-10 rounded-lg bg-[#ece6dc] flex items-center justify-center text-[#634832]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-[15px] font-bold text-[#1f1c18]">
                  {title}
                </h3>
                <p className="text-[13px] text-[#6d665d] leading-relaxed">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section
          id="route-comparison"
          className="max-w-[1180px] mx-auto px-6 py-14"
        >
          <div className="mb-8">
            <h2 className="text-[28px] md:text-[32px] font-bold tracking-tight text-[#1f1c18]">
              Fastest Route vs Safer Route
            </h2>
            <p className="mt-1.5 text-[14px] text-[#6d665d]">
              Standard navigation only optimizes for minutes. Travio optimizes
              for your safe arrival.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <DualRouteMapCard />

            <div className="lg:col-span-5 flex flex-col gap-4 justify-center">
              <div className="rounded-2xl border border-[#ebe5dc] bg-white p-5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-[15px] font-bold text-[#1f1c18] inline-flex items-center gap-2">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#dc2626]" />
                      Fastest Route (Valley Gorge)
                    </h3>
                    <div className="mt-1.5 flex items-center gap-4 text-[12px] text-[#6d665d]">
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" />
                        3h 20m
                      </span>
                      <span className="inline-flex items-center gap-1 text-[#b91c1c] font-medium">
                        <AlertTriangle className="h-3.5 w-3.5" />2 hazards
                        detected
                      </span>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-[#fee2e2] text-[#b91c1c] text-[10.5px] font-semibold">
                    High Risk
                  </span>
                </div>

                <div className="mt-3.5 rounded-lg bg-[#f9f6f2] border border-[#ebe5dc] p-3 text-[12px] text-[#5f584f] flex items-start gap-2">
                  <AlertTriangle className="h-3.5 w-3.5 text-[#b91c1c] shrink-0 mt-0.5" />
                  <span>
                    Active rockfall &amp; flash flood zone along valley floor.
                    High likelihood of vehicle entrapment.
                  </span>
                </div>
              </div>

              <div className="relative rounded-2xl border-2 border-[#15803d] bg-white p-5 shadow-xs">
                <span className="absolute -top-3 right-5 px-2.5 py-0.5 rounded-full bg-[#15803d] text-white text-[10px] font-semibold tracking-wider uppercase">
                  Recommended
                </span>

                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-[15px] font-bold text-[#1f1c18] inline-flex items-center gap-2">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#15803d]" />
                      Safer Route (High Crest Ridge)
                    </h3>
                    <div className="mt-1.5 flex items-center gap-4 text-[12px] text-[#6d665d]">
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" />
                        3h 50m
                      </span>
                      <span className="inline-flex items-center gap-1 text-[#15803d] font-medium">
                        <ShieldCheck className="h-3.5 w-3.5" />0 high-risk
                        hazards
                      </span>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-[#dcfce7] text-[#15803d] text-[10.5px] font-semibold">
                    Low Risk
                  </span>
                </div>

                <div className="mt-3.5 rounded-lg bg-[#f3f9f5] border border-[#d6e7dc] p-3 text-[12px] text-[#355c44] flex items-start gap-2">
                  <Navigation className="h-3.5 w-3.5 text-[#15803d] shrink-0 mt-0.5" />
                  <span>
                    +30 mins detour saves you from impassable washed-out roads
                    and provides continuous cell coverage.
                  </span>
                </div>

                <Link
                  href="/register"
                  className="mt-4 w-full rounded-lg bg-[#634832] hover:bg-[#4f3826] text-white py-2.5 text-[13px] font-medium transition flex items-center justify-center gap-1.5"
                >
                  Select Safer Route
                  <Check className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="max-w-[1180px] mx-auto px-6 py-10 pb-16">
          <div className="rounded-2xl bg-[#4a3525] text-white px-8 py-12 md:px-14 md:py-14 relative overflow-hidden">
            <div className="max-w-xl relative z-10">
              <h2 className="text-[30px] md:text-[36px] font-bold tracking-tight">
                Ready to travel safer?
              </h2>
              <p className="mt-2.5 text-[14px] text-[#e5ddd4] leading-relaxed">
                Plan your next journey with Travio and stay informed every step
                of the way. Zero subscriptions required to scan critical
                mountain and valley transit lines.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  href="/register"
                  className="px-5 py-2.5 rounded-lg bg-white hover:bg-[#f5f2ed] text-[#1f1c18] text-[13.5px] font-semibold transition inline-flex items-center gap-1.5"
                >
                  Get Started
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/login"
                  className="px-5 py-2.5 rounded-lg border border-white/25 bg-white/10 hover:bg-white/20 text-white text-[13.5px] font-medium transition inline-flex items-center gap-1.5"
                >
                  <Compass className="h-4 w-4" />
                  Report Hazard
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#ebe5dc] bg-[#fdfcfa]">
        <div className="max-w-[1180px] mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-5">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="h-8 w-8 rounded-lg border border-[#e3ddd4] bg-white flex items-center justify-center overflow-hidden p-1">
                <img
                  src="/images/logo.png"
                  alt="Travio Logo"
                  className="h-full w-full object-contain"
                />
              </div>
              <div>
                <p className="text-[14px] font-bold leading-tight text-[#1f1c18]">
                  Travio
                </p>
                <p className="text-[11px] text-[#6d665d]">
                  Safe Travel Map &amp; Area Alerts
                </p>
              </div>
            </Link>
            <p className="mt-3 text-[12.5px] text-[#6d665d] leading-relaxed max-w-sm">
              Travio is a travel safety intelligence platform protecting solo
              voyagers, families, and convoy fleets with real-time hazard
              verification and safer route navigation.
            </p>
          </div>

          <div className="md:col-span-2">
            <h4 className="text-[12.5px] font-bold text-[#1f1c18] mb-3">
              Navigation
            </h4>
            <ul className="space-y-2 text-[12.5px] text-[#6d665d]">
              <li>
                <a href="#map-preview" className="hover:text-[#1f1c18]">
                  Explore Map
                </a>
              </li>
              <li>
                <a href="#route-comparison" className="hover:text-[#1f1c18]">
                  Plan Route
                </a>
              </li>
              <li>
                <a href="#route-comparison" className="hover:text-[#1f1c18]">
                  Route Comparison
                </a>
              </li>
              <li>
                <a href="#features" className="hover:text-[#1f1c18]">
                  Elevation Profiles
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h4 className="text-[12.5px] font-bold text-[#1f1c18] mb-3">
              Safety &amp; Alerts
            </h4>
            <ul className="space-y-2 text-[12.5px] text-[#6d665d]">
              <li>
                <a href="#features" className="hover:text-[#1f1c18]">
                  Safety Alerts
                </a>
              </li>
              <li>
                <Link href="/login" className="hover:text-[#1f1c18]">
                  Report Hazard
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-[12.5px] font-bold text-[#1f1c18] mb-3">
              Company &amp; Legal
            </h4>
            <ul className="space-y-2 text-[12.5px] text-[#6d665d]">
              <li>
                <Link href="/login" className="hover:text-[#1f1c18]">
                  Contact / Help
                </Link>
              </li>
              <li>
                <Link href="/register" className="hover:text-[#1f1c18]">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/register" className="hover:text-[#1f1c18]">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </footer>
    </div>
  );
}