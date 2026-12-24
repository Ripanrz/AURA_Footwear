import type { Cart } from "../types";
import { formatCurrency } from "../utils/format";

interface CartDrawerProps {
  open: boolean;
  cart: Cart | null;
  busy: boolean;
  error: string;
  onClose: () => void;
  onQuantity: (productId: string, quantity: number) => void;
  onRemove: (productId: string) => void;
  onCheckout: () => void;
}

export function CartDrawer({ open, cart, busy, error, onClose, onQuantity, onRemove, onCheckout }: CartDrawerProps) {
  if (!open) return null;

  return (
    <div className="drawer-scrim" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <aside className="cart-drawer" role="dialog" aria-modal="true" aria-labelledby="cart-title">
        <div className="drawer-header">
          <div><p className="eyebrow accent-text">Your edit</p><h2 id="cart-title">Shopping bag <span>({cart?.itemCount ?? 0})</span></h2></div>
          <button className="modal-close" type="button" aria-label="Close shopping bag" onClick={onClose}>×</button>
        </div>
        {error && <p className="inline-error" role="alert">{error}</p>}
        {!cart || cart.items.length === 0 ? (
          <div className="empty-cart"><span className="empty-mark">A</span><h3>Your bag is waiting.</h3><p>Discover a considered classic, re-engineered for movement.</p><button className="button button-dark" onClick={onClose} type="button">Explore collection</button></div>
        ) : (
          <>
            <div className="cart-items">
              {cart.items.map((item) => (
                <article className="cart-item" key={item.id}>
                  <div className="cart-item-image"><img src={item.image} alt={item.imageAlt} /></div>
                  <div className="cart-item-copy">
                    <p className="eyebrow">{item.label}</p>
                    <h3>{item.name}</h3>
                    <p className="cart-item-price">{formatCurrency(item.price)}</p>
                    <div className="quantity-row">
                      <div className="quantity-control" aria-label={"Quantity for " + item.name}>
                        <button type="button" aria-label="Decrease quantity" disabled={busy || item.quantity <= 1} onClick={() => onQuantity(item.id, item.quantity - 1)}>−</button>
                        <span>{item.quantity}</span>
                        <button type="button" aria-label="Increase quantity" disabled={busy || item.quantity >= Math.min(item.stock, 10)} onClick={() => onQuantity(item.id, item.quantity + 1)}>+</button>
                      </div>
                      <button className="remove-link" type="button" disabled={busy} onClick={() => onRemove(item.id)}>Remove</button>
                    </div>
                  </div>
                  <strong className="cart-line-total">{formatCurrency(item.lineTotal)}</strong>
                </article>
              ))}
            </div>
            <div className="cart-summary">
              <div><span>Subtotal</span><strong>{formatCurrency(cart.subtotal)}</strong></div>
              <div><span>Shipping</span><strong>{cart.shipping === 0 ? "Complimentary" : formatCurrency(cart.shipping)}</strong></div>
              <p className="shipping-note">{cart.shipping === 0 ? "Complimentary shipping applied." : "Complimentary shipping on orders from Rp1.500.000."}</p>
              <div className="cart-total"><span>Total</span><strong>{formatCurrency(cart.total)}</strong></div>
              <button className="button button-dark full-button" type="button" disabled={busy} onClick={onCheckout}>Continue to checkout <span>↗</span></button>
              <p className="checkout-note">Secure checkout · Demo payment only</p>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
