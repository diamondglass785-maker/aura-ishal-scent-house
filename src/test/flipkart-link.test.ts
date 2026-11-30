import { describe, expect, it } from "vitest";
import { FLIPKART_PRODUCT_URL } from "@/lib/products";

describe("VIP Aura Flipkart listing", () => {
  it("keeps the exact user-provided product URL", () => {
    expect(FLIPKART_PRODUCT_URL).toBe("https://dl.flipkart.com/s/2n1G!gNNNN");
  });
});