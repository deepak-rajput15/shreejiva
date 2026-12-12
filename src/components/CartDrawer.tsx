"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { X, Plus, Minus, Trash2, ShoppingBag, CheckCircle2, MessageCircle } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { SITE_CONFIG } from "@/data/products";

export function CartDrawer() {
  const {
    items,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeItem,
    clearCart,
    subtotal,
  } = useCart();

  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerCity, setCustomerCity] = useState("");
  const [orderPlaced, setOrderPlaced] = useState(false);

  if (!isCartOpen) return null;

  const remainingForFreeShipping = Math.max(
    0,
    SITE_CONFIG.freeShippingThreshold - subtotal
  );
  const progressPct = Math.min(
    100,
    Math.round((subtotal / SITE_CONFIG.freeShippingThreshold) * 100)
  );
  const shippingFee = subtotal >= SITE_CONFIG.freeShippingThreshold || subtotal === 0 ? 0 : 90;
  const grandTotal = subtotal + shippingFee;

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;
    setOrderPlaced(true);
    clearCart();
  };

  const whatsappSummary = encodeURIComponent(
    `Namaste Shreejiva Enterprises! I would like to order:\n` +
      items
        .map(
          (i) =>
            `• ${i.productName} (${i.size}) x ${i.quantity} = ₹${(
              i.price * i.quantity
            ).toLocaleString("en-IN")}`
        )
        .join("\n") +
      `\nTotal: ₹${grandTotal.toLocaleString("en-IN")}\nName: ${
        customerName || "Guest"
      }\nPhone: ${customerPhone || "-"}\nCity: ${customerCity || "-"}`
  );

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
    >
      <div className="flex h-full w-full max-w-md flex-col bg-[#faf6ee] text-[#1e1b16] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#d6c7a8] px-6 py-4 bg-[#101914] text-[#faf6ee]">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#e8ba5a]" aria-hidden="true" />
            <h2 className="font-display text-xl font-semibold">
              Your Shreejiva Bag
            </h2>
          </div>
          <button
            type="button"
            onClick={() => {
              setIsCartOpen(false);
              setOrderPlaced(false);
            }}
            aria-label="Close shopping bag"
            className="rounded-full p-1.5 text-[#d7cdb7] hover:bg-[#1e2f25] hover:text-white cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Free Shipping Progress */}
        {!orderPlaced && (
          <div className="border-b border-[#e4d7be] bg-[#f3ead8] px-6 py-3">
            <p className="text-xs font-medium text-[#3c3429]">
              {remainingForFreeShipping === 0 && subtotal > 0
                ? "Unlocked: Complimentary insured glass-jar Pan-India delivery!"
                : `Add ₹${remainingForFreeShipping.toLocaleString(
                    "en-IN"
                  )} more for complimentary Pan-India shipping`}
            </p>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#dfd0b3]">
              <div
                className="h-full rounded-full bg-[#c68b28] transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        )}

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {orderPlaced ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <CheckCircle2 className="h-14 w-14 text-[#2e6b43]" />
              <h3 className="mt-4 font-display text-2xl font-bold text-[#101914]">
                Order Request Received
              </h3>
              <p className="mt-2 text-sm text-[#5c5346] leading-relaxed">
                Thank you, {customerName || "Valued Patron"}. Our Bulandshahr dispatch
                concierge will confirm your fresh batch code & UPI/COD details
                shortly on {customerPhone}.
              </p>
              <button
                type="button"
                onClick={() => {
                  setOrderPlaced(false);
                  setIsCartOpen(false);
                }}
                className="mt-6 rounded-full bg-[#101914] px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#faf6ee] hover:bg-[#1e2f25] cursor-pointer"
              >
                Continue Exploring
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <ShoppingBag className="h-12 w-12 text-[#c68b28]/60" />
              <p className="mt-4 font-display text-2xl font-semibold text-[#1e1b16]">
                Your bag is empty
              </p>
              <p className="mt-2 text-sm text-[#5c5346]">
                Discover small-batch A2 Gir Cow & Vedic Bilona Ghee crafted in
                glass apothecary jars.
              </p>
              <Link
                href="/products"
                onClick={() => setIsCartOpen(false)}
                className="mt-6 rounded-full bg-[#101914] px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#faf6ee] hover:bg-[#1e2f25]"
              >
                Explore Collection
              </Link>
            </div>
          ) : (
            <ul className="space-y-4">
              {items.map((item) => (
                <li
                  key={item.variantId}
                  className="flex gap-4 rounded-xl border border-[#e0d3b8] bg-white/75 p-3.5"
                >
                  <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-lg bg-[#f3ead8]">
                    <Image
                      src={item.image}
                      alt={item.productName}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="font-display text-base font-bold text-[#101914] leading-tight">
                          {item.productName}
                        </p>
                        <p className="mt-0.5 text-xs text-[#6a5f4e]">
                          {item.size} • SKU {item.sku}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(item.variantId)}
                        aria-label={`Remove ${item.productName}`}
                        className="text-[#8a7d68] hover:text-red-700 cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex items-center rounded-full border border-[#d6c7a8] bg-[#faf6ee]">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.variantId, item.quantity - 1)
                          }
                          aria-label="Decrease quantity"
                          className="p-1.5 text-[#1e1b16] hover:text-[#9e6914] cursor-pointer"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="px-2.5 text-xs font-semibold">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.variantId, item.quantity + 1)
                          }
                          aria-label="Increase quantity"
                          className="p-1.5 text-[#1e1b16] hover:text-[#9e6914] cursor-pointer"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <p className="text-sm font-bold text-[#101914]">
                        ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer Checkout Form */}
        {items.length > 0 && !orderPlaced && (
          <form
            onSubmit={handlePlaceOrder}
            className="border-t border-[#d6c7a8] bg-[#f3ead8] px-6 py-4 space-y-3"
          >
            <div className="space-y-1 text-sm">
              <div className="flex justify-between text-[#5c5346]">
                <span>Subtotal</span>
                <span>₹{subtotal.toLocaleString("en-IN")}</span>
              </div>
              <div className="flex justify-between text-[#5c5346]">
                <span>Insured Glass Delivery</span>
                <span>{shippingFee === 0 ? "FREE" : `₹${shippingFee}`}</span>
              </div>
              <div className="flex justify-between border-t border-[#d6c7a8] pt-1.5 text-base font-bold text-[#101914]">
                <span>Total Payable</span>
                <span>₹{grandTotal.toLocaleString("en-IN")}</span>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              <input
                type="text"
                required
                placeholder="Your Full Name"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                className="rounded-lg border border-[#d1c1a0] bg-white px-3 py-2 text-xs text-[#1e1b16] focus:border-[#c68b28] focus:outline-none"
              />
              <input
                type="tel"
                required
                placeholder="Phone / WhatsApp"
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
                className="rounded-lg border border-[#d1c1a0] bg-white px-3 py-2 text-xs text-[#1e1b16] focus:border-[#c68b28] focus:outline-none"
              />
            </div>
            <input
              type="text"
              required
              placeholder="City & Pincode (e.g. Bulandshahr 203001)"
              value={customerCity}
              onChange={(e) => setCustomerCity(e.target.value)}
              className="w-full rounded-lg border border-[#d1c1a0] bg-white px-3 py-2 text-xs text-[#1e1b16] focus:border-[#c68b28] focus:outline-none"
            />

            <div className="flex flex-col gap-2 sm:flex-row">
              <button
                type="submit"
                className="flex-1 rounded-full bg-[#101914] py-2.5 text-xs font-semibold uppercase tracking-wider text-[#faf6ee] transition hover:bg-[#1e2f25] cursor-pointer"
              >
                Place Direct Order
              </button>
              <a
                href={`https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${whatsappSummary}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#1f5c36] bg-[#256d40] px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-[#1e5733]"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                WhatsApp
              </a>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
