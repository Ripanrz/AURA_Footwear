import { Router } from "express";
import { z } from "zod";
import { addCartItem, clearCart, getCart, getCartIdFromHeader, removeCartItem, setCartItemQuantity } from "../store.js";

export const cartRouter = Router();

const addItemSchema = z.object({
  productId: z.string().min(1),
  quantity: z.number().int().min(1).max(10).default(1)
});
const quantitySchema = z.object({
  quantity: z.number().int().min(1).max(10)
});

cartRouter.get("/", (req, res) => {
  const cartId = getCartIdFromHeader(req.header("x-cart-id"));
  res.json({ data: getCart(cartId) });
});

cartRouter.post("/items", (req, res) => {
  const parsed = addItemSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: "VALIDATION_ERROR", message: "Provide a productId and a quantity between 1 and 10.", details: parsed.error.flatten() });
  const cartId = getCartIdFromHeader(req.header("x-cart-id"));
  const cart = addCartItem(cartId, parsed.data.productId, parsed.data.quantity);
  if (!cart) return res.status(409).json({ error: "CART_ITEM_UNAVAILABLE", message: "Product is unavailable or the requested quantity exceeds current stock." });
  return res.status(200).json({ data: cart });
});

cartRouter.patch("/items/:productId", (req, res) => {
  const parsed = quantitySchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: "VALIDATION_ERROR", message: "Quantity must be an integer between 1 and 10.", details: parsed.error.flatten() });
  const cartId = getCartIdFromHeader(req.header("x-cart-id"));
  const cart = setCartItemQuantity(cartId, req.params.productId, parsed.data.quantity);
  if (!cart) return res.status(404).json({ error: "CART_ITEM_NOT_FOUND", message: "Cart item not found or requested quantity exceeds stock." });
  return res.json({ data: cart });
});

cartRouter.delete("/items/:productId", (req, res) => {
  const cartId = getCartIdFromHeader(req.header("x-cart-id"));
  return res.json({ data: removeCartItem(cartId, req.params.productId) });
});

cartRouter.delete("/", (req, res) => {
  const cartId = getCartIdFromHeader(req.header("x-cart-id"));
  return res.json({ data: clearCart(cartId) });
});
