"use client";

import Link from "next/link";
import { ReactNode } from "react";
import { Compass } from "lucide-react";

interface AuthShellProps {
  badge?: string;
  heading: string;
  subheading: string;
  panelLabel: string;
  panelTitle: string;
  panelDescription: string;
  panelTag: string;
  children: ReactNode;
}

export default function AuthShell({
  badge,
  heading,
  subheading,
  panelLabel,
  panelTitle,
  panelDescription,
  panelTag,
  children,
}: AuthShellProps) {
  return (
    <div className="min-h-screen bg-[#f6f3ee] text-[#1f1c18] flex flex-col">
      {/* Top Navbar */}
      <header className="w-full px-6 md:px-12 py-4 flex items-center justify-between border-b border-[#ebe5dc] bg-[#fdfcfa]">
        <Link href="/" className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-lg border border-[#e3ddd4] bg-white flex items-center justify-center overflow-hidden p-1">
            <img
              src="/images/logo.png"
              alt="Travio Logo"
              className="h-full w-full object-contain"
            />
          </div>
          <div>
            <p className="text-[15px] font-semibold leading-tight text-[#1f1c18]">
              Travio
            </p>
            <p className="text-xs text-[#6d665d]">
              Safe Travel Map &amp; Area Alerts
            </p>
          </div>
        </Link>

        <Link
          href="/"
          className="text-sm font-medium text-[#3d3730] hover:text-[#1f1c18] transition"
        >
          ← Back to Home
        </Link>
      </header>

      {/* Main Card */}
      <main className="flex-1 flex items-center justify-center p-4 md:p-8">
        <div className="w-full max-w-[1040px] bg-white rounded-2xl shadow-[0_8px_30px_rgba(31,28,24,0.06)] border border-[#ebe5dc] overflow-hidden grid grid-cols-1 md:grid-cols-12">
          {/* Left Panel */}
          <section className="md:col-span-5 bg-[#f4f1ec] p-7 md:p-10 flex flex-col justify-center">
            <div>
              <p className="text-[11px] tracking-[0.14em] uppercase text-[#6d665d] font-semibold">
                {panelLabel}
              </p>
              <h2 className="mt-2.5 text-[24px] md:text-[26px] font-semibold leading-[1.2] text-[#1f1c18]">
                {panelTitle}
              </h2>
              <p className="mt-3 text-[13.5px] text-[#5f584f] leading-relaxed">
                {panelDescription}
              </p>
            </div>

            <div className="mt-7 relative rounded-xl overflow-hidden h-[250px] bg-[#2d3436] shadow-sm">
              <img
                src="/images/corridor.png"
                alt="Himalayan Pass Corridor"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
              <div className="absolute inset-x-3 bottom-3 flex items-center justify-between text-[11px] font-medium text-white">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/50 backdrop-blur-sm">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  Himalayan Pass Corridor
                </span>
                <span className="px-2.5 py-1 rounded-full bg-black/50 backdrop-blur-sm">
                  {panelTag}
                </span>
              </div>
            </div>
          </section>

          {/* Right Form Panel */}
          <section className="md:col-span-7 p-7 md:p-12 flex flex-col justify-center bg-white">
            {badge && (
              <div className="inline-flex items-center gap-2 text-[11px] tracking-[0.1em] uppercase text-[#6d665d] font-semibold mb-3">
                <span className="h-6 w-6 rounded-full bg-[#5e4128] text-white inline-flex items-center justify-center">
                  <Compass className="h-3.5 w-3.5" />
                </span>
                {badge}
              </div>
            )}
            <h1 className="text-[26px] md:text-[30px] font-bold tracking-tight text-[#1f1c18]">
              {heading}
            </h1>
            <p className="mt-1 text-[13.5px] text-[#6d665d]">{subheading}</p>

            <div className="mt-6">{children}</div>
          </section>
        </div>
      </main>
    </div>
  );
}