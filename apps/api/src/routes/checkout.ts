import { randomUUID } from "node:crypto";
import { Router } from "express";
import { z } from "zod";
import { clearCart, createOrder, getCart, getCartIdFromHeader, getOrder } from "../store.js";
import type { CustomerDetails, Order, PaymentMethod } from "../types.js";

export const checkoutRouter = Router();

const checkoutSchema = z.object({
  customer: z.object({
    name: z.string().trim().min(2).max(100),
    email: z.email(),
    phone: z.string().trim().min(8).max(24),
    address: z.string().trim().min(8).max(240),
    city: z.string().trim().min(2).max(80),
    postalCode: z.string().trim().min(4).max(12)
  }),
  paymentMethod: z.enum(["bank_transfer", "card", "cash_on_delivery"])
});

checkoutRouter.post("/", (req, res) => {
  const parsed = checkoutSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: "VALIDATION_ERROR", message: "Checkout details are incomplete or invalid.", details: parsed.error.flatten() });

  const cartId = getCartIdFromHeader(req.header("x-cart-id"));
  const cart = getCart(cartId);
  if (cart.items.length === 0) return res.status(409).json({ error: "EMPTY_CART", message: "Add at least one product before checking out." });

  const orderId = randomUUID();
  const order: Order = {
    id: orderId,
    orderNumber: "AURA-" + new Date().getFullYear() + "-" + orderId.slice(0, 6).toUpperCase(),
    status: "pending_payment",
    createdAt: new Date().toISOString(),
    customer: parsed.data.customer as CustomerDetails,
    paymentMethod: parsed.data.paymentMethod as PaymentMethod,
    items: cart.items,
    itemCount: cart.itemCount,
    subtotal: cart.subtotal,
    shipping: cart.shipping,
    total: cart.total
  };

  createOrder(order);
  clearCart(cartId);
  return res.status(201).json({
    data: order,
    message: "Demo order created. No payment has been charged."
  });
});

checkoutRouter.get("/:orderId", (req, res) => {
  const order = getOrder(req.params.orderId);
  if (!order) return res.status(404).json({ error: "ORDER_NOT_FOUND", message: "Order not found." });
  return res.json({ data: order });
});
