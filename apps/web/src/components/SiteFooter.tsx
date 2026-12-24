export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <a href="#home" aria-label="AURA Footwear home"><img src="/brand/aura-logo.svg" alt="AURA Footwear" /></a>
          <p>Heritage craft, reimagined for modern movement. Considered by design. Made to move.</p>
        </div>
        <div className="footer-column"><p className="eyebrow">Explore</p><a href="#collection">The collection</a><a href="#craft">Our craft</a><a href="#standard">AURA standard</a></div>
        <div className="footer-column"><p className="eyebrow">Client care</p><a href="#standard">Shipping & returns</a><a href="#craft">Care guide</a><a href="mailto:care@aurafootwear.example">Contact the atelier</a></div>
        <div className="footer-newsletter"><p className="eyebrow">Letters from AURA</p><p>Material notes, new releases, and stories from the workshop.</p><form onSubmit={(event) => { event.preventDefault(); window.alert("Thank you for your interest. Newsletter sign-up is a demo feature."); }}><label className="visually-hidden" htmlFor="newsletter-email">Email address</label><input id="newsletter-email" type="email" placeholder="Your email address" required /><button type="submit" aria-label="Subscribe to newsletter">↗</button></form></div>
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} AURA Footwear. All rights reserved.</span><div><a href="#home">Privacy</a><a href="#home">Terms</a><span>Designed with intention.</span></div></div>
    </footer>
  );
}
