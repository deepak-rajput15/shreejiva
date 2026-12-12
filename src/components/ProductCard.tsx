"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Star, ShoppingBag, ArrowUpRight } from "lucide-react";
import type { Product } from "@/data/products";
import { useCart } from "@/context/CartContext";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const [selectedIdx, setSelectedIdx] = useState(
    product.variants.length > 1 ? 1 : 0
  );
  const { addItem } = useCart();

  const activeVariant = product.variants[selectedIdx] ?? product.variants[0];
  const discountPct = activeVariant.compareAtPrice
    ? Math.round(
        ((activeVariant.compareAtPrice - activeVariant.price) /
          activeVariant.compareAtPrice) *
          100
      )
    : 0;

  const handleAdd = () => {
    addItem({
      productSlug: product.slug,
      productName: product.shortName,
      variantId: activeVariant.id,
      size: activeVariant.size,
      sku: activeVariant.sku,
      price: activeVariant.price,
      image: product.image,
    });
  };

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-[#dfd2b9] bg-white shadow-xs transition duration-300 hover:-translate-y-1 hover:border-[#c68b28]/70 hover:shadow-xl">
      {/* Product Visual */}
      <Link
        href={`/products/${product.slug}`}
        className="relative block aspect-[5/4] w-full overflow-hidden bg-[#f3ead8]"
      >
        <Image
          src={product.image}
          alt={product.imageAlt}
          fill
          className="object-cover transition duration-500 group-hover:scale-105"
        />
        {product.badge && (
          <span className="absolute top-3.5 left-3.5 rounded-full bg-[#101914]/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#e8ba5a] backdrop-blur-xs">
            {product.badge}
          </span>
        )}
        {discountPct > 0 && (
          <span className="absolute top-3.5 right-3.5 rounded-full bg-[#c68b28] px-2.5 py-1 text-[11px] font-bold text-[#101914]">
            Save {discountPct}%
          </span>
        )}
      </Link>

      {/* Content */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-center justify-between gap-2 text-xs text-[#7a6d5a]">
          <span className="font-semibold uppercase tracking-wider text-[#9e6914]">
            {product.category}
          </span>
          <span className="inline-flex items-center gap-1 font-medium text-[#1e1b16]">
            <Star className="h-3.5 w-3.5 fill-[#d99b26] text-[#d99b26]" aria-hidden="true" />
            {product.rating.toFixed(1)} ({product.reviewCount})
          </span>
        </div>

        <Link href={`/products/${product.slug}`} className="mt-2 block">
          <h3 className="font-display text-2xl font-bold text-[#101914] transition group-hover:text-[#9e6914]">
            {product.name}
          </h3>
        </Link>

        <p className="mt-2 line-clamp-2 text-sm text-[#5c5346] leading-relaxed">
          {product.tagline}
        </p>

        {/* Ratio & Method Pill */}
        <p className="mt-3 text-xs font-medium text-[#4a4134] bg-[#faf6ee] border border-[#eae0cb] rounded-lg px-3 py-1.5">
          {product.milkRatio} • {product.smokePoint} Smoke Pt
        </p>

        {/* Variant Size Selector */}
        <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label={`Select size for ${product.name}`}>
          {product.variants.map((variant, idx) => {
            const selected = idx === selectedIdx;
            return (
              <button
                key={variant.id}
                type="button"
                onClick={() => setSelectedIdx(idx)}
                className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                  selected
                    ? "border-[#101914] bg-[#101914] text-[#faf6ee]"
                    : "border-[#dfd2b9] bg-[#faf6ee] text-[#3a3329] hover:border-[#c68b28]"
                }`}
              >
                {variant.size}
              </button>
            );
          })}
        </div>

        {/* Price & Action */}
        <div className="mt-auto flex items-center justify-between gap-3 border-t border-[#efe5d2] pt-4 mt-5">
          <div>
            <div className="flex items-baseline gap-2">
              <span className="text-xl font-bold text-[#101914]">
                ₹{activeVariant.price.toLocaleString("en-IN")}
              </span>
              {activeVariant.compareAtPrice && (
                <span className="text-xs text-[#8a7d68] line-through">
                  ₹{activeVariant.compareAtPrice.toLocaleString("en-IN")}
                </span>
              )}
            </div>
            <p className="text-[11px] text-[#6e6252]">{activeVariant.weightLabel}</p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleAdd}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#c68b28] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-[#101914] transition hover:bg-[#d99d34] cursor-pointer"
            >
              <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
              Add
            </button>
            <Link
              href={`/products/${product.slug}`}
              aria-label={`View full details for ${product.name}`}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#d6c7a8] text-[#101914] transition hover:bg-[#101914] hover:text-[#faf6ee]"
            >
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
