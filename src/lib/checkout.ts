export type DeliveryMethod = "pickup" | "delivery";

export const PICKUP_FEE = 0;
export const DELIVERY_FEE = 8000;

export function getDeliveryFee(method: DeliveryMethod | null) {
  return method === "delivery" ? DELIVERY_FEE : PICKUP_FEE;
}

export function calculateOrderTotal(subtotal: number, method: DeliveryMethod | null) {
  return subtotal + getDeliveryFee(method);
}
