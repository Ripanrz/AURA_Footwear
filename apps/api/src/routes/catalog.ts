import { Router } from "express";
import { products } from "../data/products.js";

export const catalogRouter = Router();

catalogRouter.get("/categories", (_req, res) => {
  const slugs = [...new Set(products.flatMap((product) => product.categories))];
  const data = slugs.map((slug) => ({
    slug,
    name: slug.charAt(0).toUpperCase() + slug.slice(1),
    count: products.filter((product) => product.categories.includes(slug)).length
  }));
  res.json({ data });
});

catalogRouter.get("/products", (req, res) => {
  const search = typeof req.query.search === "string" ? req.query.search.trim().toLowerCase() : "";
  const category = typeof req.query.category === "string" ? req.query.category.trim().toLowerCase() : "";
  const sort = typeof req.query.sort === "string" ? req.query.sort : "featured";
  const page = Math.max(1, Number(req.query.page) || 1);
  const limit = Math.min(50, Math.max(1, Number(req.query.limit) || 50));

  let result = products.filter((product) => {
    const matchesSearch = !search || [product.name, product.description, product.material, ...product.categories].join(" ").toLowerCase().includes(search);
    const matchesCategory = !category || product.categories.includes(category);
    return matchesSearch && matchesCategory;
  });

  if (sort === "price-asc") result = [...result].sort((a, b) => a.price - b.price);
  if (sort === "price-desc") result = [...result].sort((a, b) => b.price - a.price);
  if (sort === "name") result = [...result].sort((a, b) => a.name.localeCompare(b.name));
  if (sort === "featured") result = [...result].sort((a, b) => Number(b.featured) - Number(a.featured));

  const total = result.length;
  const data = result.slice((page - 1) * limit, page * limit);
  res.json({ data, meta: { total, page, limit, pages: Math.ceil(total / limit) } });
});

catalogRouter.get("/products/:slug", (req, res) => {
  const product = products.find((item) => item.slug === req.params.slug);
  if (!product) return res.status(404).json({ error: "PRODUCT_NOT_FOUND", message: "Product not found." });
  return res.json({ data: product });
});
