"use client";

import React, { useState } from "react";
import { ShoppingBag, ShieldCheck, Check, Truck, FlaskConical } from "lucide-react";
import Link from "next/link";
import type { Product } from "@/data/products";
import { useCart } from "@/context/CartContext";

export function ProductDetailClient({ product }: { product: Product }) {
  const [selectedIdx, setSelectedIdx] = useState(
    product.variants.length > 1 ? 1 : 0
  );
  const [quantity, setQuantity] = useState(1);
  const { addItem } = useCart();

  const variant = product.variants[selectedIdx] ?? product.variants[0];

  const handleAdd = () => {
    addItem(
      {
        productSlug: product.slug,
        productName: product.shortName,
        variantId: variant.id,
        size: variant.size,
        sku: variant.sku,
        price: variant.price,
        image: product.image,
      },
      quantity
    );
  };

  return (
    <div className="space-y-6">
      {/* Variant Selector */}
      <div>
        <p className="text-xs font-bold uppercase tracking-wider text-[#5c5346]">
          Choose Pack Size & Vessel
        </p>
        <div className="mt-2.5 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {product.variants.map((v, idx) => {
            const active = idx === selectedIdx;
            return (
              <button
                key={v.id}
                type="button"
                onClick={() => setSelectedIdx(idx)}
                className={`relative rounded-xl border p-3.5 text-left transition cursor-pointer ${
                  active
                    ? "border-[#101914] bg-[#101914] text-[#faf6ee] shadow-md"
                    : "border-[#dfd2b9] bg-white text-[#1e1b16] hover:border-[#c68b28]"
                }`}
              >
                {v.savingsBadge && (
                  <span
                    className={`mb-1 inline-block rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${
                      active
                        ? "bg-[#e8ba5a] text-[#101914]"
                        : "bg-[#f3ead8] text-[#9e6914]"
                    }`}
                  >
                    {v.savingsBadge}
                  </span>
                )}
                <p className="font-display text-xl font-bold">{v.size}</p>
                <p
                  className={`text-xs ${
                    active ? "text-[#cfc4af]" : "text-[#6e6252]"
                  }`}
                >
                  {v.weightLabel}
                </p>
                <p className="mt-1.5 text-sm font-bold">
                  ₹{v.price.toLocaleString("en-IN")}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Price Summary + Qty + Add */}
      <div className="rounded-2xl border border-[#dfd2b9] bg-[#f3ead8]/70 p-5 space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div className="flex items-baseline gap-3">
            <span className="text-3xl font-bold text-[#101914]">
              ₹{(variant.price * quantity).toLocaleString("en-IN")}
            </span>
            {variant.compareAtPrice && (
              <span className="text-base text-[#7a6d5a] line-through">
                ₹{(variant.compareAtPrice * quantity).toLocaleString("en-IN")}
              </span>
            )}
          </div>
          <span className="text-xs font-medium text-[#2e6b43]">
            In Stock • Fresh Batch Dispatch
          </span>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="inline-flex items-center justify-between rounded-full border border-[#c68b28]/50 bg-white px-4 py-2 sm:w-36">
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              aria-label="Decrease quantity"
              className="text-lg font-bold text-[#101914] cursor-pointer"
            >
              −
            </button>
            <span className="text-sm font-bold">{quantity}</span>
            <button
              type="button"
              onClick={() => setQuantity((q) => q + 1)}
              aria-label="Increase quantity"
              className="text-lg font-bold text-[#101914] cursor-pointer"
            >
              +
            </button>
          </div>

          <button
            type="button"
            onClick={handleAdd}
            className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#101914] px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-[#faf6ee] transition hover:bg-[#1e2f25] cursor-pointer"
          >
            <ShoppingBag className="h-4 w-4 text-[#e8ba5a]" aria-hidden="true" />
            Add {variant.size} to Bag
          </button>
        </div>

        <div className="grid grid-cols-1 gap-2 pt-2 text-xs text-[#4a4134] sm:grid-cols-3">
          <span className="inline-flex items-center gap-1.5">
            <Truck className="h-3.5 w-3.5 text-[#9e6914]" aria-hidden="true" />
            Free Shipping ≥ ₹1,499
          </span>
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="h-3.5 w-3.5 text-[#9e6914]" aria-hidden="true" />
            Insured Glass Packaging
          </span>
          <Link
            href="/lab-reports"
            className="inline-flex items-center gap-1.5 font-semibold text-[#9e6914] hover:underline"
          >
            <FlaskConical className="h-3.5 w-3.5" aria-hidden="true" />
            View NABL Lab Report
          </Link>
        </div>
      </div>

      {/* Key Specs Quick List */}
      <ul className="grid grid-cols-1 gap-2 text-xs text-[#4a4134] sm:grid-cols-2">
        <li className="flex items-center gap-2">
          <Check className="h-4 w-4 text-[#2e6b43]" aria-hidden="true" />
          <strong>Breed:</strong> {product.breed}
        </li>
        <li className="flex items-center gap-2">
          <Check className="h-4 w-4 text-[#2e6b43]" aria-hidden="true" />
          <strong>Origin:</strong> {product.origin}
        </li>
        <li className="flex items-center gap-2">
          <Check className="h-4 w-4 text-[#2e6b43]" aria-hidden="true" />
          <strong>Yield:</strong> {product.milkRatio}
        </li>
        <li className="flex items-center gap-2">
          <Check className="h-4 w-4 text-[#2e6b43]" aria-hidden="true" />
          <strong>Smoke Point:</strong> {product.smokePoint}
        </li>
      </ul>
    </div>
  );
}
