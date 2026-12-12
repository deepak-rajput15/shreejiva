"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { FAQItem } from "@/data/products";

interface FaqAccordionProps {
  faqs: FAQItem[];
}

export function FaqAccordion({ faqs }: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-[#dfd2b9] rounded-2xl border border-[#dfd2b9] bg-white/90">
      {faqs.map((faq, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={faq.question} className="px-5 py-4 sm:px-7 sm:py-5">
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 text-left cursor-pointer"
            >
              <h3 className="font-display text-lg font-bold text-[#101914] sm:text-xl">
                {faq.question}
              </h3>
              <ChevronDown
                className={`h-5 w-5 shrink-0 text-[#9e6914] transition-transform duration-200 ${
                  isOpen ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              />
            </button>
            {isOpen && (
              <p className="mt-3 text-sm leading-relaxed text-[#52493d] sm:text-base">
                {faq.answer}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}
