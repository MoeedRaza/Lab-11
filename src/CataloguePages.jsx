import React, { useEffect, useState } from 'react';
import { formatPrice, storeRequest } from '../store.js';
import { productArt, starterProducts } from './catalogue.js';
import { Notice, PageHeader, ProductArt, ProductCard } from './components.jsx';
import { useAddToCart, useStoreData } from './hooks.js';

async function loadCatalogue(signal) {
  const [products, categories] = await Promise.all([
    storeRequest('/products', { signal }),
    storeRequest('/categories', { signal }),
  ]);
  return { products, categories };
}

const previewCategories = [...new Set(starterProducts.map(product => product.category))];

export function MarketplacePage() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const { data, error, loading } = useStoreData(loadCatalogue);
  const { add, pendingId, notice } = useAddToCart();
  const products = data?.products ?? starterProducts;
  const categories = data?.categories ?? previewCategories;
  const query = search.trim().toLowerCase();
  const visibleProducts = products.filter(product =>
    (!category || product.category === category) &&
    `${product.game} ${product.name}`.toLowerCase().includes(query));

  return <>
    <PageHeader title="Marketplace" label="All Games">
      Browse currency and digital-value products across all supported titles.
    </PageHeader>
    <main className="section-block">
      <div className="container">
        <div className="filter-bar mb-5">
          <div className="row g-3">
            <div className="col-lg-8">
              <label className="form-label" htmlFor="catalog-search">Search catalogue</label>
              <input id="catalog-search" type="search" className="form-control" placeholder="Search game or currency"
                value={search} onChange={event => setSearch(event.target.value)} />
            </div>
            <div className="col-lg-4">
              <label className="form-label" htmlFor="catalog-category">Category</label>
              <select id="catalog-category" className="form-select" value={category}
                onChange={event => setCategory(event.target.value)}>
                <option value="">All games</option>
                {categories.map(name => <option key={name}>{name}</option>)}
              </select>
            </div>
          </div>
        </div>
        {notice && <Notice {...notice} />}
        {loading && <p className="section-copy" role="status">Loading products…</p>}
        {error && <Notice error message="Could not load the live catalogue. Showing starter packages." />}
        {!loading && <>
          <p className="section-copy" role="status">
            {visibleProducts.length ? `${visibleProducts.length} product${visibleProducts.length === 1 ? '' : 's'} found.` : 'No products match your filters.'}
          </p>
          <div className="row g-4">
            {visibleProducts.map(product => <ProductCard key={product.id} product={product}
              art={productArt[product.id]} onAdd={data ? add : undefined} pendingId={pendingId} />)}
          </div>
        </>}
      </div>
    </main>
    <footer className="site-footer">
      <div className="container">
        <div className="footer-bottom mt-0 pt-0 border-0"><b>Lootify: Secure currency for every realm.</b></div>
      </div>
    </footer>
  </>;
}

const productId = Number(new URLSearchParams(location.search).get('id') ?? 1);

function loadProduct(signal) {
  if (!Number.isInteger(productId) || productId < 1 || productId > 2147483647) {
    return Promise.reject(Object.assign(new Error('Product not found.'), { status: 404 }));
  }
  return storeRequest(`/products/${productId}`, { signal });
}

export function ProductPage() {
  const [quantity, setQuantity] = useState('1');
  const { data: product, error, loading } = useStoreData(loadProduct);
  const { add, pendingId, notice } = useAddToCart();

  useEffect(() => {
    if (product) document.title = `${product.name} | Lootify`;
  }, [product]);

  function submit(event) {
    event.preventDefault();
    add(product, Number(quantity));
  }

  return <main className="product-detail">
    <div className="container">
      {loading && <p className="section-copy" role="status">Loading package…</p>}
      {error && <>
        <h1>Package unavailable</h1>
        <Notice error message={error.status ? error.message : 'Could not load this package. Check that the backend is running.'} />
        <a className="btn btn-darkline" href="products.html">Back to Marketplace</a>
      </>}
      {product && <div className="row align-items-center g-5">
        <div className="col-lg-6">
          <div className="product-visual"><ProductArt product={product} image={productArt[product.id]?.image} /></div>
        </div>
        <div className="col-lg-6">
          <div className="section-label mb-2">{product.game} · Digital Currency</div>
          <div className="product-info">
            <h1>{product.name}</h1>
            <p className="section-copy">{product.game} digital currency package.</p>
            <div className="product-price">{formatPrice(product.price)}</div>
            <div className="product-meta">
              <div className="product-meta-row"><span>Game</span><strong>{product.game}</strong></div>
              <div className="product-meta-row"><span>Category</span><strong>{product.category}</strong></div>
              <div className="product-meta-row"><span>Type</span><strong>Digital</strong></div>
            </div>
            <form onSubmit={submit}>
              <div className="mb-4">
                <label className="form-label" htmlFor="product-quantity">Quantity</label>
                <input id="product-quantity" type="number" min="1" max="10" required className="form-control"
                  value={quantity} onChange={event => setQuantity(event.target.value)} />
              </div>
              <button className="btn btn-accent w-100" type="submit" disabled={pendingId !== null}>
                {pendingId !== null ? 'Adding…' : `Add to Cart · ${formatPrice(product.price)}`}
              </button>
            </form>
            {notice && <div className="mt-3"><Notice {...notice} /></div>}
          </div>
        </div>
      </div>}
    </div>
  </main>;
}
