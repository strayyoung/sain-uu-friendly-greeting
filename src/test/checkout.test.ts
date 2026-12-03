import { describe, expect, it } from "vitest";
import { calculateOrderTotal, DELIVERY_FEE, getDeliveryFee, PICKUP_FEE } from "@/lib/checkout";

describe("checkout fulfillment prices", () => {
  it("charges exactly 0₮ for branch pickup", () => {
    expect(PICKUP_FEE).toBe(0);
    expect(getDeliveryFee("pickup")).toBe(0);
    expect(calculateOrderTotal(559000, "pickup")).toBe(559000);
  });

  it("charges exactly 8,000₮ for delivery", () => {
    expect(DELIVERY_FEE).toBe(8000);
    expect(getDeliveryFee("delivery")).toBe(8000);
    expect(calculateOrderTotal(559000, "delivery")).toBe(567000);
  });
});
