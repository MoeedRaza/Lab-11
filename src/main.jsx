import React, { useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import 'bootstrap/dist/css/bootstrap.min.css';
import '../style.css';
import AccountPage from './AccountPage.jsx';
import { MarketplacePage, ProductPage } from './CataloguePages.jsx';
import { Navigation } from './components.jsx';
import HomePage from './HomePage.jsx';
import { CartPage, CheckoutPage, OrdersPage } from './ShoppingPages.jsx';

const pages = {
  'index.html': <HomePage />,
  'products.html': <MarketplacePage />,
  'product.html': <ProductPage />,
  'cart.html': <CartPage />,
  'checkout.html': <CheckoutPage />,
  'orders.html': <OrdersPage />,
  'login.html': <AccountPage />,
  'signup.html': <AccountPage signup />,
};

const page = location.pathname.split('/').pop() || 'index.html';

function App() {
  useEffect(() => {
    if (page === 'index.html' && location.hash === '#reviews') {
      document.getElementById('reviews')?.scrollIntoView();
    }
  }, []);

  return <>
    <Navigation page={page} />
    {pages[page]}
  </>;
}

createRoot(document.getElementById('root')).render(<App />);
