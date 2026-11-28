import { describe, expect, it } from "vitest";
import { cartTotals, discountPct, getProductVariant, PRODUCTS } from "@/lib/products";

describe("confirmed VIP Perfume size pricing", () => {
  it("keeps VIP Aura 30 ml at ₹350 against ₹700", () => {
    const variant = getProductVariant(PRODUCTS.aura, "30ml");
    expect(variant).toEqual({ size: "30ml", price: 350, mrp: 700 });
    expect(discountPct(variant)).toBe(50);
  });

  it("keeps VIP Aura 50 ml at ₹450 against ₹900", () => {
    const variant = getProductVariant(PRODUCTS.aura, "50ml");
    expect(variant).toEqual({ size: "50ml", price: 450, mrp: 900 });
    expect(discountPct(variant)).toBe(50);
  });

  it("keeps VIP Ishal 30 ml at ₹350 against ₹700", () => {
    const variant = getProductVariant(PRODUCTS.ishal, "30ml");
    expect(variant).toEqual({ size: "30ml", price: 350, mrp: 700 });
    expect(discountPct(variant)).toBe(50);
  });

  it("keeps VIP Ishal 50 ml at ₹450 against ₹900", () => {
    const variant = getProductVariant(PRODUCTS.ishal, "50ml");
    expect(variant).toEqual({ size: "50ml", price: 450, mrp: 900 });
    expect(discountPct(variant)).toBe(50);
  });

  it("uses the selected size price in totals", () => {
    const selected = getProductVariant(PRODUCTS.ishal, "30ml");
    expect(cartTotals([{ ...selected, qty: 2 }])).toMatchObject({ mrpTotal: 1400, subtotal: 700, savings: 700, total: 700 });
  });
});