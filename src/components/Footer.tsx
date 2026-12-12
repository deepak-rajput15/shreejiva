import Link from "next/link";
import Image from "next/image";
import { ShieldCheck, MapPin, Mail, Phone, Award } from "lucide-react";
import { PRODUCTS, SITE_CONFIG } from "@/data/products";
import { JOURNAL_ARTICLES } from "@/data/journal";

export function Footer() {
  return (
    <footer className="bg-[#101914] text-[#e7decb] border-t border-[#c68b28]/30">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="space-y-5">
            <div className="flex items-center gap-3">
              <Image
                src="/images/shreejiva-emblem.svg"
                alt="Shreejiva Enterprises Emblem"
                width={44}
                height={44}
                className="h-11 w-11"
              />
              <div>
                <p className="font-display text-2xl font-bold tracking-wide text-[#faf6ee]">
                  SHREEJIVA
                </p>
                <p className="text-[11px] uppercase tracking-[0.22em] text-[#e8ba5a]">
                  Enterprises
                </p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-[#bfb5a2]">
              Crafting 100% pure, NABL lab-tested A2 Gir Cow Bilona Ghee and
              Shuddha Murrah Buffalo Bilona Ghee in traditional small batches.
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#c68b28]/40 bg-[#18251d] px-3 py-1 text-xs text-[#e8ba5a]">
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                FSSAI: {SITE_CONFIG.fssaiLicense}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#c68b28]/40 bg-[#18251d] px-3 py-1 text-xs text-[#e8ba5a]">
                <Award className="h-3.5 w-3.5" aria-hidden="true" />
                NABL Tested
              </span>
            </div>
          </div>

          {/* Ghee Collection Links */}
          <div>
            <h3 className="font-display text-lg font-semibold text-[#faf6ee] tracking-wide">
              Pure Ghee Collection
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#bfb5a2]">
              {PRODUCTS.map((product) => (
                <li key={product.slug}>
                  <Link
                    href={`/products/${product.slug}`}
                    className="transition hover:text-[#e8ba5a]"
                  >
                    {product.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/products"
                  className="font-medium text-[#e8ba5a] transition hover:underline"
                >
                  View All Variants & Sizes →
                </Link>
              </li>
            </ul>
          </div>

          {/* Purity, B2B & Knowledge */}
          <div>
            <h3 className="font-display text-lg font-semibold text-[#faf6ee] tracking-wide">
              Purity & Knowledge
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#bfb5a2]">
              <li>
                <Link href="/process/vedic-bilona" className="hover:text-[#e8ba5a]">
                  30:1 Vedic Bilona Method
                </Link>
              </li>
              <li>
                <Link href="/lab-reports" className="hover:text-[#e8ba5a]">
                  NABL Batch Lab Certificates
                </Link>
              </li>
              <li>
                <Link href="/bulk-orders" className="hover:text-[#e8ba5a]">
                  Bulk, HoReCa & Temple Supply
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#e8ba5a]">
                  About Shreejiva Enterprises
                </Link>
              </li>
              {JOURNAL_ARTICLES.slice(0, 2).map((article) => (
                <li key={article.slug}>
                  <Link
                    href={`/journal/${article.slug}`}
                    className="line-clamp-1 hover:text-[#e8ba5a]"
                  >
                    {article.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Dispatch */}
          <div>
            <h3 className="font-display text-lg font-semibold text-[#faf6ee] tracking-wide">
              Connect With Us
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#bfb5a2]">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-[#e8ba5a] mt-0.5" aria-hidden="true" />
                <span>{SITE_CONFIG.address.formatted}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#e8ba5a]" aria-hidden="true" />
                <a href={`tel:${SITE_CONFIG.phone.replace(/\s+/g, "")}`} className="hover:text-[#e8ba5a]">
                  {SITE_CONFIG.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#e8ba5a]" aria-hidden="true" />
                <a href={`mailto:${SITE_CONFIG.email}`} className="hover:text-[#e8ba5a]">
                  {SITE_CONFIG.email}
                </a>
              </li>
            </ul>
            <Link
              href="/contact"
              className="mt-5 inline-flex items-center rounded-full border border-[#e8ba5a]/50 px-5 py-2 text-xs font-semibold uppercase tracking-wider text-[#e8ba5a] transition hover:bg-[#e8ba5a] hover:text-[#101914]"
            >
              Visit / Request Callback
            </Link>
          </div>
        </div>

        <div className="gold-divider my-10" />

        <div className="flex flex-col items-center justify-between gap-4 text-xs text-[#9b9280] sm:flex-row">
          <p>
            © 2026 {SITE_CONFIG.companyName}. All rights reserved.
          </p>
          <p>
            Ethically Sourced • Small-Batch Wooden Bilona • Pan-India Glass Jar Packaging
          </p>
        </div>
      </div>
    </footer>
  );
}
