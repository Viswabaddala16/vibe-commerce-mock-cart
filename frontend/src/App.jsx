import React, { useEffect, useState } from 'react';
import ProductGrid from './components/ProductGrid';
import CartView from './components/CartView';
import CheckoutModal from './components/CheckoutModal';
import api from './api';

export default function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState({ items: [], total: 0 });
  const [checkoutReceipt, setCheckoutReceipt] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);

  async function loadProducts() {
    const res = await api.getProducts();
    setProducts(res.data);
  }

  async function loadCart() {
    const res = await api.getCart();
    setCart(res.data);
  }

  useEffect(() => {
    loadProducts();
    loadCart();
  }, []);

  async function addToCart(productId, qty=1) {
    await api.addToCart({ productId, qty });
    loadCart();
  }

  async function removeFromCart(itemId) {
    await api.deleteCartItem(itemId);
    loadCart();
  }

  async function updateCartItem(itemId, qty) {
    await api.updateCartItem(itemId, { qty });
    loadCart();
  }

  async function checkout(data) {
    // send cart items + form data
    const res = await api.checkout({ cartItems: cart.items.map(i => ({ productId: i.product._id, qty: i.qty })), ...data });
    setCheckoutReceipt(res.data.receipt);
    setModalOpen(true);
    // clear cart items on frontend (optional)
    // For demo, delete all cart items
    for (const it of cart.items) {
      await api.deleteCartItem(it._id);
    }
    loadCart();
  }

  return (
    <div className="app">
      <header className="header">
        <h1>Vibe Commerce — Mock Cart</h1>
      </header>

      <main className="container">
        <div className="left">
          <ProductGrid products={products} onAdd={addToCart} />
        </div>

        <aside className="right">
          <CartView cart={cart} onRemove={removeFromCart} onUpdate={updateCartItem} onCheckout={() => setModalOpen(true)} onPay={() => {}} />
        </aside>
      </main>

      <CheckoutModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        total={cart.total}
        onSubmit={checkout}
        receipt={checkoutReceipt}
      />
    </div>
  );
}
