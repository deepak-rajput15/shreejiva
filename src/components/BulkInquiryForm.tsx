"use client";

import React, { useState } from "react";
import { CheckCircle2, Send, MessageCircle } from "lucide-react";
import { SITE_CONFIG } from "@/data/products";

export function BulkInquiryForm() {
  const [businessName, setBusinessName] = useState("");
  const [contactName, setContactName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [category, setCategory] = useState("HoReCa / Luxury Hotel / Restaurant");
  const [volume, setVolume] = useState("25 - 100 Litres / Month");
  const [productPref, setProductPref] = useState("A2 Gir Cow Bilona Ghee");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="rounded-3xl border border-[#2e6b43]/30 bg-white p-8 text-center shadow-sm">
        <CheckCircle2 className="mx-auto h-12 w-12 text-[#2e6b43]" />
        <h2 className="mt-4 font-display text-3xl font-bold text-[#101914]">
          Wholesale Quote Request Logged
        </h2>
        <p className="mt-2 text-sm text-[#5c5346] max-w-md mx-auto">
          Thank you, <strong>{contactName}</strong> ({businessName}). Our B2B
          trade desk will share GST wholesale slabs, NABL sample dossier, and
          dispatch timeline within 4 business hours.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-6 rounded-full bg-[#101914] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-[#faf6ee] cursor-pointer"
        >
          Submit Another Requirement
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl border border-[#dfd2b9] bg-white p-6 sm:p-8 shadow-sm space-y-5"
    >
      <div>
        <h2 className="font-display text-3xl font-bold text-[#101914]">
          Request Wholesale & GST Pricing
        </h2>
        <p className="mt-1 text-sm text-[#5c5346]">
          Direct factory dispatch from {SITE_CONFIG.companyName}, Bulandshahr (U.P.).
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-[#4a4134] mb-1.5">
            Company / Temple / Organization *
          </label>
          <input
            type="text"
            required
            value={businessName}
            onChange={(e) => setBusinessName(e.target.value)}
            placeholder="e.g. Heritage Sweets Pvt Ltd"
            className="w-full rounded-xl border border-[#d6c7a8] bg-[#faf6ee] px-4 py-2.5 text-sm focus:border-[#c68b28] focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-[#4a4134] mb-1.5">
            Contact Person Name *
          </label>
          <input
            type="text"
            required
            value={contactName}
            onChange={(e) => setContactName(e.target.value)}
            placeholder="Full Name"
            className="w-full rounded-xl border border-[#d6c7a8] bg-[#faf6ee] px-4 py-2.5 text-sm focus:border-[#c68b28] focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-[#4a4134] mb-1.5">
            Phone / WhatsApp *
          </label>
          <input
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98XXX XXXXX"
            className="w-full rounded-xl border border-[#d6c7a8] bg-[#faf6ee] px-4 py-2.5 text-sm focus:border-[#c68b28] focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-[#4a4134] mb-1.5">
            Business Email *
          </label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="procurement@company.com"
            className="w-full rounded-xl border border-[#d6c7a8] bg-[#faf6ee] px-4 py-2.5 text-sm focus:border-[#c68b28] focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-[#4a4134] mb-1.5">
            Buyer Segment
          </label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full rounded-xl border border-[#d6c7a8] bg-[#faf6ee] px-4 py-2.5 text-sm focus:border-[#c68b28] focus:outline-none"
          >
            <option>HoReCa / Luxury Hotel / Restaurant</option>
            <option>Temple Prasad & Religious Trust</option>
            <option>Ayurvedic Clinic & Pharmacy</option>
            <option>Corporate & Festive Gifting Hampers</option>
            <option>Retail Distributor / Organic Store</option>
            <option>Export / Private Label</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-[#4a4134] mb-1.5">
            Estimated Requirement
          </label>
          <select
            value={volume}
            onChange={(e) => setVolume(e.target.value)}
            className="w-full rounded-xl border border-[#d6c7a8] bg-[#faf6ee] px-4 py-2.5 text-sm focus:border-[#c68b28] focus:outline-none"
          >
            <option>15 - 25 Litres (Trial Batch)</option>
            <option>25 - 100 Litres / Month</option>
            <option>100 - 500 Litres / Month</option>
            <option>500+ Litres / Custom Tin Contract</option>
            <option>50+ Corporate Gift Jars</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-[#4a4134] mb-1.5">
          Preferred Ghee Variant
        </label>
        <select
          value={productPref}
          onChange={(e) => setProductPref(e.target.value)}
          className="w-full rounded-xl border border-[#d6c7a8] bg-[#faf6ee] px-4 py-2.5 text-sm focus:border-[#c68b28] focus:outline-none"
        >
          <option>A2 Gir Cow Bilona Ghee</option>
          <option>Shuddha Murrah Buffalo Bilona Ghee</option>
          <option>Both Variants (Gir Cow + Murrah Buffalo)</option>
        </select>
      </div>

      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-[#4a4134] mb-1.5">
          Packaging Preference & Delivery City
        </label>
        <textarea
          rows={3}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Specify 15kg tins, 5L packs, custom co-branded gift jars, and destination city..."
          className="w-full rounded-xl border border-[#d6c7a8] bg-[#faf6ee] px-4 py-2.5 text-sm focus:border-[#c68b28] focus:outline-none"
        />
      </div>

      <div className="flex flex-wrap gap-3 pt-2">
        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-full bg-[#101914] px-7 py-3.5 text-xs font-bold uppercase tracking-wider text-[#faf6ee] transition hover:bg-[#1e2f25] cursor-pointer"
        >
          <Send className="h-3.5 w-3.5 text-[#e8ba5a]" aria-hidden="true" />
          Submit B2B Inquiry
        </button>
        <a
          href={`https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
            "Namaste Shreejiva Enterprises! Looking for bulk/wholesale ghee pricing."
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-[#256d40] px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-[#1f5c36] hover:bg-[#e6f3ea]"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          Instant WhatsApp B2B Desk
        </a>
      </div>
    </form>
  );
}
