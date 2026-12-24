import type { Product } from "../types";
import { formatCurrency } from "../utils/format";

interface QuickViewModalProps {
  product: Product | null;
  onClose: () => void;
  onAdd: (product: Product) => void;
  busy: boolean;
}

export function QuickViewModal({ product, onClose, onAdd, busy }: QuickViewModalProps) {
  if (!product) return null;

  return (
    <div className="modal-scrim" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <section className="quick-modal" role="dialog" aria-modal="true" aria-labelledby="quick-modal-title">
        <button className="modal-close" type="button" onClick={onClose} aria-label="Close product quick view">×</button>
        <div className="quick-modal-image"><img src={product.image} alt={product.imageAlt} /></div>
        <div className="quick-modal-copy">
          <p className="eyebrow accent-text">{product.label}</p>
          <h2 id="quick-modal-title">{product.name}</h2>
          <p className="quick-price">{formatCurrency(product.price)}</p>
          <p>{product.description}</p>
          <dl className="detail-list">
            <div><dt>Material</dt><dd>{product.material}</dd></div>
            <div><dt>Colour</dt><dd>{product.color}</dd></div>
            <div><dt>Availability</dt><dd>{product.stock > 0 ? "Ready to ship" : "Currently unavailable"}</dd></div>
          </dl>
          <button className="button button-dark full-button" type="button" disabled={busy || product.stock < 1} onClick={() => onAdd(product)}>
            {busy ? "Adding to bag…" : "Add to bag"} <span>↗</span>
          </button>
        </div>
      </section>
    </div>
  );
}
