import React from 'react';
import { formatPrice } from '../store.js';
import { productArt, starterProducts } from './catalogue.js';
import { ProductCard } from './components.jsx';

const marketSnapshot = [1, 3, 10, 11].map(id => starterProducts.find(product => product.id === id));

export default function HomePage() {
  return <>
    <header className="hero">
      <div className="container position-relative">
        <div className="row align-items-center">
          <div className="col-lg-7">
            <div className="eyebrow">MULTI-GAME DIGITAL MARKETPLACE</div>
            <h1>Your loadout starts here.</h1>
            <p>Browse game currency and digital account-value products across competitive shooters, MOBAs and sports
              titles in one focused marketplace.</p>
            <div className="d-flex flex-wrap gap-3 mt-4">
              <a href="products.html" className="btn btn-accent">Browse Marketplace</a>
              <a href="#reviews" className="btn btn-darkline">Customer Reviews</a>
            </div>
          </div>
          <div className="col-lg-5">
            <div className="hero-panel">
              <div className="hero-panel-head">
                <div>
                  <div className="section-label">MARKET SNAPSHOT</div><strong>Popular packages</strong>
                </div>
                <div className="status">● ONLINE</div>
              </div>
              {marketSnapshot.map(product => <div className="market-row" key={product.id}>
                <div><span className="market-game">{product.game}</span><span className="market-currency">{product.name}</span></div>
                <div className="market-price">{formatPrice(product.price)}</div>
              </div>)}
            </div>
          </div>
        </div>
      </div>
    </header>
    <section className="section-block">
      <div className="container">
        <div className="d-flex flex-wrap justify-content-between align-items-end gap-3 mb-5">
          <div>
            <div className="section-label mb-2">FEATURED INVENTORY</div>
            <h2 className="section-title mb-0">Popular game currency packages.</h2>
          </div>
          <a href="products.html" className="btn btn-darkline">View Full Marketplace</a>
        </div>
        <div className="row g-4">
          {starterProducts.slice(0, 6).map(product =>
            <ProductCard key={product.id} product={product} art={productArt[product.id]} />)}
        </div>
      </div>
    </section>
    <section className="section-block section-dark" id="reviews">
      <div className="container">
        <div className="section-label mb-2">CUSTOMER REVIEWS</div>
        <h2 className="section-title mb-5">Feedback from our users.</h2>
        <div className="row g-4">
          <div className="col-md-4">
            <div className="review-card">
              <div className="stars">★★★★★</div>
              <p className="review-text mt-3">The catalogue is easy to scan and the PKR pricing makes comparing packages much
                simpler.</p>
              <div className="reviewer"><strong>Moeed Raza</strong><span>Regular user</span></div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="review-card">
              <div className="stars">★★★★★</div>
              <p className="review-text mt-3">I found the Valorant package quickly and the checkout layout is clean without
                unnecessary clutter.</p>
              <div className="reviewer"><strong>Abdullah Kazmi</strong><span>Valorant customer</span></div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="review-card">
              <div className="stars">★★★★☆</div>
              <p className="review-text mt-3">Having FPS, MOBA and FC products in one catalogue makes the marketplace feel
                much more complete.</p>
              <div className="reviewer"><strong>Usman Khan</strong><span>Multi-game customer</span></div>
            </div>
          </div>
        </div>
      </div>
    </section>
    <footer className="site-footer">
      <div className="container">
        <div className="row g-4">
          <div className="col-lg-6"><a className="navbar-brand" href="index.html">LOOT<span className="brand-accent">IFY</span></a>
            <p className="section-copy mt-3">A website for your every game currency.</p>
          </div>
          <div className="col-6 col-lg-3">
            <div className="footer-heading mb-3">MARKET</div><a className="footer-link" href="products.html">Products</a><a
              className="footer-link" href="cart.html">Cart</a><a className="footer-link" href="checkout.html">Checkout</a>
          </div>
          <div className="col-6 col-lg-3">
            <div className="footer-heading mb-3">ACCOUNT</div><a className="footer-link" href="login.html">Login</a><a
              className="footer-link" href="signup.html">Sign Up</a>
          </div>
        </div>
        <div className="footer-bottom">Lootify: Secure currency for every realm.</div>
      </div>
    </footer>
  </>;
}
