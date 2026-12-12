'use client';

import React from 'react';
import Image from 'next/image';
import { ArrowUpRight, ExternalLink } from 'lucide-react';
import { IndustryCategory } from '@/lib/types';

interface Props {
  categories: IndustryCategory[];
}

export default function IndustryCategories({ categories }: Props) {
  // Sort strictly by display_order so 01 to 11 are in exact sequence
  const sortedCategories = [...categories].sort((a, b) => a.display_order - b.display_order);

  return (
    <section id="industries" className="py-20 sm:py-28 bg-[#F8FAFC] border-b border-gray-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-10 sm:mb-14">
          <h2 className="text-3xl sm:text-5xl font-black text-ink tracking-tight leading-tight">
            Explore Website Demos by Industry
          </h2>
        </div>

        {/* ONE CONSISTENT SYSTEM: Premium Editorial 3-Column Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 sm:gap-9">
          {sortedCategories.map((cat, idx) => {
            const demoNumber = idx + 1;

            return (
              <a
                key={cat.id || idx}
                href={cat.live_url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between bg-gradient-to-br from-white via-[#F3F6FC] to-[#E9EFFB] rounded-2xl border border-slate-200/90 overflow-hidden shadow-[0_8px_24px_-6px_rgba(15,23,42,0.08)] hover:shadow-2xl hover:border-blue-300/80 transition-all duration-300 transform hover:-translate-y-1.5 relative focus:outline-none focus:ring-2 focus:ring-accent"
              >
                <div>
                  {/* Card Top Bar */}
                  <div className="px-5 py-3 bg-gradient-to-r from-[#EEF3FB] to-[#E5ECF9] border-b border-slate-200/80 flex items-center justify-between">
                    <span className="font-mono text-xs font-black text-accent tracking-wider uppercase">
                      Demo {demoNumber}
                    </span>
                    <span
                      className="w-7 h-7 rounded-lg bg-white/95 border border-slate-200/90 text-slate-600 group-hover:bg-accent group-hover:border-accent group-hover:text-white flex items-center justify-center transition-all shadow-2xs"
                      aria-hidden="true"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </span>
                  </div>

                  {/* Large Website Preview Mockup Image */}
                  <div className="relative w-full aspect-[16/10] overflow-hidden bg-slate-100">
                    <Image
                      src={cat.preview_image}
                      alt={`${cat.name} — Website Demo Preview`}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover object-top group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-gray-900/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>

                  {/* Card Content & Details */}
                  <div className="p-6">
                    <div className="mb-2.5">
                      <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-700 bg-emerald-50 border border-emerald-200/70 px-2.5 py-0.5 rounded-full font-semibold">
                        Live Demo
                      </span>
                    </div>

                    <h3 className="font-bold text-xl text-gray-900 group-hover:text-accent transition-colors leading-snug tracking-tight">
                      {cat.name}
                    </h3>
                  </div>
                </div>

                {/* Card Action Footer — Highlighted Explore Live Demo Button */}
                <div className="px-6 py-4 bg-gradient-to-r from-[#EEF3FB]/90 to-[#E5ECF9]/90 border-t border-slate-200/70">
                  <div className="w-full px-4 py-2.5 rounded-xl bg-accent group-hover:bg-accent-hover text-white flex items-center justify-between text-xs font-mono font-bold uppercase tracking-wider shadow-sm group-hover:shadow-md transition-all duration-200">
                    <span>Explore Live Demo</span>
                    <span className="w-6 h-6 rounded-full bg-white/20 group-hover:bg-white text-white group-hover:text-accent flex items-center justify-center transition-all duration-200">
                      <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </span>
                  </div>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
