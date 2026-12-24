import { useState, type FormEvent } from "react";
import type { CheckoutFormData, Order } from "../types";
import { formatCurrency } from "../utils/format";

interface CheckoutModalProps {
  open: boolean;
  busy: boolean;
  error: string;
  order: Order | null;
  onClose: () => void;
  onSubmit: (form: CheckoutFormData) => void;
}

const initialForm: CheckoutFormData = {
  name: "",
  email: "",
  phone: "",
  address: "",
  city: "",
  postalCode: "",
  paymentMethod: "bank_transfer"
};

export function CheckoutModal({ open, busy, error, order, onClose, onSubmit }: CheckoutModalProps) {
  const [form, setForm] = useState<CheckoutFormData>(initialForm);
  if (!open) return null;

  const update = (field: keyof CheckoutFormData, value: string) => setForm((current) => ({ ...current, [field]: value }));

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit(form);
  };

  return (
    <div className="modal-scrim checkout-scrim" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget && !busy) onClose(); }}>
      <section className="checkout-modal" role="dialog" aria-modal="true" aria-labelledby="checkout-title">
        <button className="modal-close" type="button" aria-label="Close checkout" onClick={onClose}>×</button>
        {order ? (
          <div className="order-success">
            <span className="success-mark">✓</span>
            <p className="eyebrow accent-text">Order received</p>
            <h2 id="checkout-title">A considered choice.</h2>
            <p>Your demo order has been created. This is a simulation; no payment has been charged.</p>
            <div className="order-number"><span>Order reference</span><strong>{order.orderNumber}</strong></div>
            <div className="order-number"><span>Order total</span><strong>{formatCurrency(order.total)}</strong></div>
            <button className="button button-dark full-button" type="button" onClick={onClose}>Continue exploring</button>
          </div>
        ) : (
          <>
            <p className="eyebrow accent-text">Almost yours</p>
            <h2 id="checkout-title">Checkout</h2>
            <p className="checkout-intro">Enter your delivery details to create a simulated AURA order.</p>
            {error && <p className="inline-error" role="alert">{error}</p>}
            <form className="checkout-form" onSubmit={submit}>
              <label>Full name<input autoComplete="name" required minLength={2} value={form.name} onChange={(event) => update("name", event.target.value)} /></label>
              <div className="form-two-columns">
                <label>Email address<input type="email" autoComplete="email" required value={form.email} onChange={(event) => update("email", event.target.value)} /></label>
                <label>Phone number<input type="tel" autoComplete="tel" required minLength={8} value={form.phone} onChange={(event) => update("phone", event.target.value)} /></label>
              </div>
              <label>Delivery address<textarea autoComplete="street-address" required minLength={8} rows={2} value={form.address} onChange={(event) => update("address", event.target.value)} /></label>
              <div className="form-two-columns">
                <label>City<input autoComplete="address-level2" required value={form.city} onChange={(event) => update("city", event.target.value)} /></label>
                <label>Postal code<input autoComplete="postal-code" required minLength={4} value={form.postalCode} onChange={(event) => update("postalCode", event.target.value)} /></label>
              </div>
              <label>Payment method<select value={form.paymentMethod} onChange={(event) => update("paymentMethod", event.target.value as CheckoutFormData["paymentMethod"])}>
                <option value="bank_transfer">Bank transfer (demo)</option>
                <option value="card">Card (demo — no charge)</option>
                <option value="cash_on_delivery">Cash on delivery (demo)</option>
              </select></label>
              <button className="button button-dark full-button" type="submit" disabled={busy}>{busy ? "Creating order…" : "Place demo order"} <span>↗</span></button>
              <p className="checkout-note">No payment gateway is connected. Submitting creates a demo order only.</p>
            </form>
          </>
        )}
      </section>
    </div>
  );
}
