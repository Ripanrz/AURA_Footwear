import { randomUUID } from "node:crypto";
import { products } from "./data/products.js";
import type { Cart, CartLine, Order } from "./types.js";

const cartQuantities = new Map<string, Map<string, number>>();
const orders = new Map<string, Order>();

export function normalizeCartId(value: string | undefined): string {
  if (value && /^[a-zA-Z0-9-]{8,80}$/.test(value)) return value;
  return "guest-demo";
}

export function getCartIdFromHeader(header: string | undefined): string {
  return normalizeCartId(header);
}

export function getCart(cartId: string): Cart {
  const quantities = cartQuantities.get(cartId) ?? new Map<string, number>();
  cartQuantities.set(cartId, quantities);

  const items: CartLine[] = [];
  for (const [productId, quantity] of quantities.entries()) {
    const product = products.find((item) => item.id === productId);
    if (!product) continue;
    items.push({ ...product, quantity, lineTotal: product.price * quantity });
  }

  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + item.lineTotal, 0);
  const shipping = subtotal === 0 || subtotal >= 1500000 ? 0 : 35000;

  return { id: cartId, items, itemCount, subtotal, shipping, total: subtotal + shipping };
}

export function addCartItem(cartId: string, productId: string, quantity: number): Cart | null {
  const product = products.find((item) => item.id === productId);
  if (!product || product.stock < 1) return null;

  const quantities = cartQuantities.get(cartId) ?? new Map<string, number>();
  const nextQuantity = (quantities.get(productId) ?? 0) + quantity;
  if (nextQuantity > Math.min(product.stock, 10)) return null;

  quantities.set(productId, nextQuantity);
  cartQuantities.set(cartId, quantities);
  return getCart(cartId);
}

export function setCartItemQuantity(cartId: string, productId: string, quantity: number): Cart | null {
  const quantities = cartQuantities.get(cartId);
  const product = products.find((item) => item.id === productId);
  if (!quantities || !quantities.has(productId) || !product || quantity > Math.min(product.stock, 10)) return null;
  quantities.set(productId, quantity);
  return getCart(cartId);
}

export function removeCartItem(cartId: string, productId: string): Cart {
  cartQuantities.get(cartId)?.delete(productId);
  return getCart(cartId);
}

export function clearCart(cartId: string): Cart {
  cartQuantities.set(cartId, new Map<string, number>());
  return getCart(cartId);
}

export function createOrder(order: Order): void {
  orders.set(order.id, order);
}

export function getOrder(orderId: string): Order | undefined {
  return orders.get(orderId);
}

export function createOrderId(): string {
  return randomUUID();
}
