import type { Product } from "../types";
import { formatCurrency } from "../utils/format";

interface ProductCardProps {
  product: Product;
  onQuickView: (product: Product) => void;
  onAdd: (product: Product) => void;
  busy: boolean;
}

export function ProductCard({ product, onQuickView, onAdd, busy }: ProductCardProps) {
  return (
    <article className="product-card">
      <div className="product-visual">
        <img src={product.image} alt={product.imageAlt} loading="lazy" />
        <span className="product-tag">{product.featured ? "AURA selection" : "Made to move"}</span>
        <button className="quick-view-button" type="button" aria-label={"Quick view " + product.name} onClick={() => onQuickView(product)}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6Z"/><circle cx="12" cy="12" r="2.5"/></svg>
          <span>Quick view</span>
        </button>
      </div>
      <div className="product-copy">
        <p className="eyebrow product-index">{product.label}</p>
        <div className="product-heading">
          <h3>{product.name}</h3>
          <span className="product-price">{formatCurrency(product.price)}</span>
        </div>
        <p className="product-description">{product.description}</p>
        <div className="product-meta">
          <span>{product.material}</span>
          <span>{product.stock > 0 ? "In stock" : "Out of stock"}</span>
        </div>
        <button className="add-button" type="button" onClick={() => onAdd(product)} disabled={busy || product.stock < 1}>
          {busy ? "Adding…" : product.stock < 1 ? "Sold out" : "Add to bag"}
          <span aria-hidden="true">↗</span>
        </button>
      </div>
    </article>
  );
}
