import assert from "node:assert/strict";
import { once } from "node:events";
import type { AddressInfo } from "node:net";
import { test } from "node:test";
import { app } from "./app.js";

async function withServer(run: (baseUrl: string) => Promise<void>) {
  const server = app.listen(0, "127.0.0.1");
  await once(server, "listening");
  const address = server.address() as AddressInfo;
  try {
    await run("http://127.0.0.1:" + address.port);
  } finally {
    await new Promise<void>((resolve, reject) => server.close((error) => error ? reject(error) : resolve()));
  }
}

test("catalog returns seeded AURA products", async () => {
  await withServer(async (baseUrl) => {
    const response = await fetch(baseUrl + "/api/products");
    assert.equal(response.status, 200);
    const body = await response.json() as { data: Array<{ slug: string }> };
    assert.ok(body.data.length >= 3);
    assert.ok(body.data.some((product) => product.slug === "the-hybrid-derby"));
  });
});

test("cart accepts an item and checkout creates a demo order", async () => {
  await withServer(async (baseUrl) => {
    const headers = { "content-type": "application/json", "x-cart-id": "test-cart-0001" };
    const addResponse = await fetch(baseUrl + "/api/cart/items", {
      method: "POST",
      headers,
      body: JSON.stringify({ productId: "aura-001", quantity: 1 })
    });
    assert.equal(addResponse.status, 200);
    const cartBody = await addResponse.json() as { data: { itemCount: number } };
    assert.equal(cartBody.data.itemCount, 1);

    const checkoutResponse = await fetch(baseUrl + "/api/checkout", {
      method: "POST",
      headers,
      body: JSON.stringify({
        customer: {
          name: "AURA Test",
          email: "test@example.com",
          phone: "+628123456789",
          address: "Jl. Contoh Nomor 10",
          city: "Bandung",
          postalCode: "40123"
        },
        paymentMethod: "bank_transfer"
      })
    });
    assert.equal(checkoutResponse.status, 201);
    const orderBody = await checkoutResponse.json() as { data: { orderNumber: string; total: number } };
    assert.match(orderBody.data.orderNumber, /^AURA-/);
    assert.ok(orderBody.data.total > 0);
  });
});
