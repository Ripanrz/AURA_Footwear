import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { api } from "./api/client";
import { CartDrawer } from "./components/CartDrawer";
import { CheckoutModal } from "./components/CheckoutModal";
import { ProductCard } from "./components/ProductCard";
import { QuickViewModal } from "./components/QuickViewModal";
import { SiteFooter } from "./components/SiteFooter";
import { SiteHeader } from "./components/SiteHeader";
import type { Cart, CheckoutFormData, Order, Product } from "./types";
import { formatCurrency } from "./utils/format";

const filters = [
  { id: "all", label: "All pieces" },
  { id: "heritage", label: "Heritage" },
  { id: "performance", label: "Performance" }
];

function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [cart, setCart] = useState<Cart | null>(null);
  const [loading, setLoading] = useState(true);
  const [catalogError, setCatalogError] = useState("");
  const [cartError, setCartError] = useState("");
  const [activeFilter, setActiveFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [checkoutBusy, setCheckoutBusy] = useState(false);
  const [checkoutError, setCheckoutError] = useState("");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [busyProduct, setBusyProduct] = useState("");
  const [order, setOrder] = useState<Order | null>(null);
  const [notice, setNotice] = useState("");
  const [noticeVisible, setNoticeVisible] = useState(false);
  const searchRef = useRef<HTMLInputElement>(null);
  const noticeTimer = useRef<number | undefined>(undefined);

  const showNotice = useCallback((message: string) => {
    setNotice(message);
    setNoticeVisible(true);
    window.clearTimeout(noticeTimer.current);
    noticeTimer.current = window.setTimeout(() => setNoticeVisible(false), 2600);
  }, []);

  const refreshCart = useCallback(async () => {
    const nextCart = await api.getCart();
    setCart(nextCart);
    return nextCart;
  }, []);

  useEffect(() => {
    let mounted = true;
    Promise.all([api.getProducts(), api.getCart()])
      .then(([catalog, currentCart]) => {
        if (!mounted) return;
        setProducts(catalog);
        setCart(currentCart);
        setCatalogError("");
      })
      .catch((error: unknown) => {
        if (mounted) setCatalogError(error instanceof Error ? error.message : "Unable to load the AURA storefront.");
      })
      .finally(() => { if (mounted) setLoading(false); });
    return () => { mounted = false; };
  }, []);

  useEffect(() => () => window.clearTimeout(noticeTimer.current), []);

  const visibleProducts = useMemo(() => products.filter((product) => {
    const matchesFilter = activeFilter === "all" || product.categories.includes(activeFilter);
    const query = search.trim().toLowerCase();
    const matchesSearch = !query || [product.name, product.description, product.material, product.color].join(" ").toLowerCase().includes(query);
    return matchesFilter && matchesSearch;
  }), [products, activeFilter, search]);

  const handleAdd = async (product: Product) => {
    setBusyProduct(product.id);
    setCartError("");
    try {
      const nextCart = await api.addToCart(product.id);
      setCart(nextCart);
      setSelectedProduct(null);
      showNotice(product.name + " added to your bag.");
    } catch (error) {
      const message = error instanceof Error ? error.message : "Could not add this item.";
      setCartError(message);
      showNotice(message);
    } finally {
      setBusyProduct("");
    }
  };

  const handleQuantity = async (productId: string, quantity: number) => {
    try {
      setCartError("");
      setCart(await api.setQuantity(productId, quantity));
    } catch (error) {
      setCartError(error instanceof Error ? error.message : "Could not update the cart.");
    }
  };

  const handleRemove = async (productId: string) => {
    try {
      setCartError("");
      setCart(await api.removeFromCart(productId));
    } catch (error) {
      setCartError(error instanceof Error ? error.message : "Could not remove the item.");
    }
  };

  const handleCheckout = async (form: CheckoutFormData) => {
    setCheckoutBusy(true);
    setCheckoutError("");
    try {
      const createdOrder = await api.checkout(form);
      setOrder(createdOrder);
      await refreshCart();
    } catch (error) {
      setCheckoutError(error instanceof Error ? error.message : "Unable to create the demo order.");
    } finally {
      setCheckoutBusy(false);
    }
  };

  const openSearch = () => {
    setSearchOpen(true);
    setActiveFilter("all");
    document.getElementById("collection")?.scrollIntoView({ behavior: "smooth", block: "start" });
    window.setTimeout(() => searchRef.current?.focus(), 350);
  };

  const openCheckout = () => {
    setCartOpen(false);
    setCheckoutError("");
    setOrder(null);
    setCheckoutOpen(true);
  };

  return (
    <>
      <SiteHeader
        cartCount={cart?.itemCount ?? 0}
        onCart={() => setCartOpen(true)}
        onSearch={openSearch}
        onWishlist={() => showNotice("Wishlist is a demo interaction. Sign in will be available in a future release.")}
        onAccount={() => showNotice("Customer accounts are not connected in this demo storefront.")}
      />

      <main>
        <section id="home" className="hero-section">
          <div className="hero-copy">
            <p className="eyebrow hero-eyebrow"><span /> Independent design / Est. 2026</p>
            <h1>WHERE HERITAGE<br />MEETS MODERN<br /><em>INNOVATION.</em></h1>
            <p className="hero-intro">Classic forms, considered materials, and a new language of movement. Footwear shaped by the past, engineered for what comes next.</p>
            <div className="hero-actions">
              <a className="button button-dark" href="#collection">Explore the collection <span>↗</span></a>
              <span className="hero-note">01 — 03 / NEW HYBRIDS</span>
            </div>
            <div className="release-pill"><span /> LIMITED RELEASE: THE KINETIC BROGUE</div>
          </div>
          <div className="hero-visual">
            <img src="https://images.unsplash.com/photo-1614252369475-531a9a?auto=format&fit=crop&q=85&w=1500" alt="AURA hybrid footwear editorial image" />
            <div className="hero-shade" />
            <div className="annotation annotation-top"><span className="annotation-rule" /><span>Full-Grain<br />Italian Calfskin</span></div>
            <div className="annotation annotation-bottom"><span>Kinetic Cushioned<br />Outsole</span><span className="annotation-rule" /></div>
            <span className="visual-index">AURA / MATERIAL STUDY 001</span>
          </div>
          <div className="hero-scroll-note">Scroll to discover <span /></div>
        </section>

        <section id="collection" className="collection-section">
          <div className="section-shell">
            <div className="section-heading">
              <div>
                <p className="eyebrow accent-text">Designed in contrast / Made to move</p>
                <h2>NEW HYBRIDS <span>//</span> THE AURA COLLECTION</h2>
                <p>Three expressions of a single idea: timeless craft should never stand still.</p>
              </div>
              <a className="text-link" href="#product-grid" onClick={() => { setActiveFilter("all"); setSearch(""); }}>View all pieces <span>↗</span></a>
            </div>

            <div className="collection-toolbar">
              <div className="filter-tabs" role="group" aria-label="Filter collection">
                {filters.map((filter) => (
                  <button key={filter.id} type="button" className={activeFilter === filter.id ? "filter-tab active" : "filter-tab"} aria-pressed={activeFilter === filter.id} onClick={() => setActiveFilter(filter.id)}>{filter.label}</button>
                ))}
              </div>
              {searchOpen && <div className="search-field"><input ref={searchRef} type="search" placeholder="Search the collection…" value={search} onChange={(event) => setSearch(event.target.value)} aria-label="Search products" /><button type="button" aria-label="Close search" onClick={() => { setSearch(""); setSearchOpen(false); }}>×</button></div>}
            </div>

            {catalogError && <div className="catalog-error" role="alert"><strong>Storefront connection issue.</strong><span>{catalogError}</span><button type="button" onClick={() => window.location.reload()}>Retry</button></div>}
            {loading ? <div className="catalog-loading" role="status">Preparing the collection…</div> : (
              <div id="product-grid" className="product-grid">
                {visibleProducts.map((product) => <ProductCard key={product.id} product={product} onQuickView={setSelectedProduct} onAdd={handleAdd} busy={busyProduct === product.id} />)}
                {visibleProducts.length === 0 && <div className="no-products"><h3>No pieces found.</h3><p>Try another search or category.</p><button className="text-link" onClick={() => { setSearch(""); setActiveFilter("all"); }} type="button">Reset filters ↗</button></div>}
              </div>
            )}
            <p className="collection-footnote">CRAFTED WITH INTENTION <span>·</span> DESIGNED TO GO FURTHER</p>
          </div>
        </section>

        <section id="craft" className="craft-section">
          <div className="craft-visual"><img src="https://images.unsplash.com/photo-1520639888713-7851133b1ed0?auto=format&fit=crop&q=85&w=1300" alt="Leather footwear detail and considered craftsmanship" loading="lazy" /></div>
          <div className="craft-copy">
            <p className="eyebrow accent-text">A dialogue between two worlds</p>
            <h2>The soul of a classic.<br /><em>The pace of tomorrow.</em></h2>
            <p>We begin with forms that have earned their place in the wardrobe: the derby, the loafer, the brogue. Then we question what they can become. Thoughtful materials meet responsive construction, bringing familiar silhouettes into a more kinetic future.</p>
            <a className="text-link" href="#standard">Discover our principles <span>↗</span></a>
          </div>
        </section>

        <section id="standard" className="standard-section" aria-label="The AURA standard">
          <div className="standard-item">
            <svg viewBox="0 0 32 32" aria-hidden="true"><path d="M5 25h22M8 25V12l8-6 8 6v13M12 25v-8h8v8M4 12l12-9 12 9"/></svg>
            <div><h3>Handcrafted in Italy</h3><p>A human touch in every detail</p></div>
          </div>
          <div className="standard-item">
            <svg viewBox="0 0 32 32" aria-hidden="true"><path d="M4 19c5-8 8-8 12-3s7 5 12-3M4 24c5-8 8-8 12-3s7 5 12-3M4 14c5-8 8-8 12-3s7 5 12-3"/></svg>
            <div><h3>Dual-Density Cushioning</h3><p>Balanced comfort in every stride</p></div>
          </div>
          <div className="standard-item">
            <svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3 26 7v8c0 7-4.5 11.5-10 14-5.5-2.5-10-7-10-14V7l10-4Z"/><path d="m11 16 3.3 3.3L21 12"/></svg>
            <div><h3>Lifetime Craft Guarantee</h3><p>Made to be kept, not replaced</p></div>
          </div>
        </section>
      </main>

      <SiteFooter />

      <CartDrawer open={cartOpen} cart={cart} busy={Boolean(busyProduct)} error={cartError} onClose={() => setCartOpen(false)} onQuantity={handleQuantity} onRemove={handleRemove} onCheckout={openCheckout} />
      <QuickViewModal product={selectedProduct} onClose={() => setSelectedProduct(null)} onAdd={handleAdd} busy={Boolean(busyProduct)} />
      <CheckoutModal open={checkoutOpen} busy={checkoutBusy} error={checkoutError} order={order} onClose={() => { setCheckoutOpen(false); setOrder(null); }} onSubmit={handleCheckout} />
      <div className={noticeVisible ? "toast visible" : "toast"} role="status" aria-live="polite">{notice}</div>
    </>
  );
}

export default App;
