import type { Cart, CheckoutFormData, Order, Product, Category } from "../types";

const API_BASE = (import.meta.env.VITE_API_URL || "/api").replace(/\/$/, "");
const CART_STORAGE_KEY = "aura-footwear-cart-id";

function getCartId(): string {
  try {
    const existing = window.localStorage.getItem(CART_STORAGE_KEY);
    if (existing) return existing;
    const id = "aura-" + (window.crypto?.randomUUID?.() ?? Math.random().toString(36).slice(2) + Date.now());
    window.localStorage.setItem(CART_STORAGE_KEY, id);
    return id;
  } catch {
    return "aura-browser-session";
  }
}

async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  const headers = new Headers(init.headers);
  headers.set("Accept", "application/json");
  headers.set("Content-Type", "application/json");
  headers.set("x-cart-id", getCartId());

  let response: Response;
  try {
    response = await fetch(API_BASE + path, { ...init, headers });
  } catch {
    throw new Error("Cannot reach the AURA API. Make sure the backend is running on port 4000.");
  }

  const payload = await response.json().catch(() => ({})) as { message?: string; error?: string };
  if (!response.ok) {
    throw new Error(payload.message || payload.error || "The request could not be completed.");
  }
  return payload as T;
}

export const api = {
  async getProducts(): Promise<Product[]> {
    const result = await request<{ data: Product[] }>("/products?sort=featured");
    return result.data;
  },
  async getCategories(): Promise<Category[]> {
    const result = await request<{ data: Category[] }>("/categories");
    return result.data;
  },
  async getCart(): Promise<Cart> {
    const result = await request<{ data: Cart }>("/cart");
    return result.data;
  },
  async addToCart(productId: string, quantity = 1): Promise<Cart> {
    const result = await request<{ data: Cart }>("/cart/items", {
      method: "POST",
      body: JSON.stringify({ productId, quantity })
    });
    return result.data;
  },
  async setQuantity(productId: string, quantity: number): Promise<Cart> {
    const result = await request<{ data: Cart }>("/cart/items/" + encodeURIComponent(productId), {
      method: "PATCH",
      body: JSON.stringify({ quantity })
    });
    return result.data;
  },
  async removeFromCart(productId: string): Promise<Cart> {
    const result = await request<{ data: Cart }>("/cart/items/" + encodeURIComponent(productId), { method: "DELETE" });
    return result.data;
  },
  async checkout(form: CheckoutFormData): Promise<Order> {
    const result = await request<{ data: Order }>("/checkout", {
      method: "POST",
      body: JSON.stringify({
        customer: {
          name: form.name,
          email: form.email,
          phone: form.phone,
          address: form.address,
          city: form.city,
          postalCode: form.postalCode
        },
        paymentMethod: form.paymentMethod
      })
    });
    return result.data;
  }
};
