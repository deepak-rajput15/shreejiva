"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, ShoppingBag, ShieldCheck, PhoneCall } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { SITE_CONFIG } from "@/data/products";

const NAV_LINKS = [
  { href: "/products", label: "Ghee Collection" },
  { href: "/process/vedic-bilona", label: "Bilona Process" },
  { href: "/lab-reports", label: "Lab Reports" },
  { href: "/bulk-orders", label: "Bulk & B2B" },
  { href: "/journal", label: "Vedic Journal" },
  { href: "/about", label: "Our Heritage" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const { totalItems, setIsCartOpen } = useCart();

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#d6c7a8]/60 bg-[#faf6ee]/95 backdrop-blur-md">
      {/* Top Trust & Announcement Strip */}
      <div className="bg-[#101914] px-4 py-2 text-center text-xs tracking-wide text-[#f2e7cf]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-6 gap-y-1">
          <span className="inline-flex items-center gap-1.5 font-medium text-[#e8ba5a]">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            100% NABL Lab Tested Purity
          </span>
          <span className="hidden sm:inline text-[#a8a08f]">•</span>
          <span>Free Pan-India Glass Jar Delivery Above ₹{SITE_CONFIG.freeShippingThreshold}</span>
          <span className="hidden md:inline text-[#a8a08f]">•</span>
          <Link
            href="/bulk-orders"
            className="hidden md:inline-flex items-center gap-1 text-[#e8ba5a] underline-offset-4 hover:underline"
          >
            <PhoneCall className="h-3 w-3" aria-hidden="true" />
            HoReCa & Bulk Orders
          </Link>
        </div>
      </div>

      {/* Main Navigation Row */}
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8"
      >
        {/* Brand Identity */}
        <Link href="/" className="group flex items-center gap-3 focus:outline-none">
          <Image
            src="/images/shreejiva-emblem.svg"
            alt="Shreejiva Enterprises Emblem"
            width={42}
            height={42}
            className="h-10 w-10 transition-transform duration-300 group-hover:scale-105"
            priority
          />
          <div className="flex flex-col">
            <span className="font-display text-xl font-bold tracking-wide text-[#101914] sm:text-2xl leading-none">
              SHREEJIVA
            </span>
            <span className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#9e6914] mt-1">
              Enterprises • Est. Heritage
            </span>
          </div>
        </Link>

        {/* Desktop Links */}
        <ul className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map((link) => {
            const active =
              pathname === link.href ||
              (link.href !== "/" && pathname.startsWith(link.href));
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`text-sm font-medium transition-colors ${
                    active
                      ? "text-[#9e6914] underline decoration-[#c68b28] decoration-2 underline-offset-8"
                      : "text-[#2c261e] hover:text-[#9e6914]"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <Link
            href="/contact"
            className="hidden sm:inline-flex items-center rounded-full border border-[#c68b28]/40 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#1e1b16] transition hover:border-[#c68b28] hover:bg-[#f3ead8]"
          >
            Contact
          </Link>

          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            aria-label={`Open shopping bag with ${totalItems} items`}
            className="relative inline-flex items-center gap-2 rounded-full bg-[#101914] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#faf6ee] transition hover:bg-[#1e2f25] cursor-pointer"
          >
            <ShoppingBag className="h-4 w-4 text-[#e8ba5a]" aria-hidden="true" />
            <span className="hidden sm:inline">Bag</span>
            <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#c68b28] px-1.5 text-[11px] font-bold text-[#101914]">
              {totalItems}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="inline-flex items-center justify-center rounded-lg p-2 text-[#1e1b16] hover:bg-[#f3ead8] lg:hidden cursor-pointer"
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#d6c7a8]/60 bg-[#faf6ee] px-4 py-4 lg:hidden">
          <ul className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-lg px-3 py-2.5 text-base font-medium text-[#1e1b16] hover:bg-[#f3ead8]"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="block rounded-lg px-3 py-2.5 text-base font-medium text-[#9e6914] hover:bg-[#f3ead8]"
              >
                Contact & Store Locator
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
