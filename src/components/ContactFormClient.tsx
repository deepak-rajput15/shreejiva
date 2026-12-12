"use client";

import React, { useState } from "react";
import { CheckCircle2, Send } from "lucide-react";

export function ContactFormClient() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <div className="rounded-3xl border border-[#2e6b43]/30 bg-white p-8 text-center">
        <CheckCircle2 className="mx-auto h-12 w-12 text-[#2e6b43]" />
        <h2 className="mt-4 font-display text-3xl font-bold text-[#101914]">
          Message Sent to Shreejiva Care
        </h2>
        <p className="mt-2 text-sm text-[#5c5346]">
          Thank you, {name}. Our customer & trade desk will reach out on{" "}
          {phone} shortly.
        </p>
        <button
          type="button"
          onClick={() => setSent(false)}
          className="mt-6 rounded-full bg-[#101914] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-[#faf6ee] cursor-pointer"
        >
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
      className="rounded-3xl border border-[#dfd2b9] bg-white p-6 sm:p-8 shadow-xs space-y-4"
    >
      <h2 className="font-display text-3xl font-bold text-[#101914]">
        Send Us a Message
      </h2>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <input
          type="text"
          required
          placeholder="Your Name *"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="rounded-xl border border-[#d6c7a8] bg-[#faf6ee] px-4 py-2.5 text-sm focus:border-[#c68b28] focus:outline-none"
        />
        <input
          type="tel"
          required
          placeholder="Phone / WhatsApp *"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="rounded-xl border border-[#d6c7a8] bg-[#faf6ee] px-4 py-2.5 text-sm focus:border-[#c68b28] focus:outline-none"
        />
      </div>
      <input
        type="email"
        required
        placeholder="Email Address *"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="w-full rounded-xl border border-[#d6c7a8] bg-[#faf6ee] px-4 py-2.5 text-sm focus:border-[#c68b28] focus:outline-none"
      />
      <textarea
        rows={4}
        required
        placeholder="Ask about batch codes, retail orders, delivery timelines, or distributorship..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        className="w-full rounded-xl border border-[#d6c7a8] bg-[#faf6ee] px-4 py-2.5 text-sm focus:border-[#c68b28] focus:outline-none"
      />
      <button
        type="submit"
        className="inline-flex items-center gap-2 rounded-full bg-[#101914] px-7 py-3 text-xs font-bold uppercase tracking-wider text-[#faf6ee] hover:bg-[#1e2f25] cursor-pointer"
      >
        <Send className="h-3.5 w-3.5 text-[#e8ba5a]" aria-hidden="true" />
        Send Inquiry
      </button>
    </form>
  );
}
