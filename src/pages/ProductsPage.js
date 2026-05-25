import React, { useEffect, useState } from 'react';
import API, { authHeader } from '../utils/api';
import ProductCard from '../components/ProductCard';
import CartSidebar from '../components/CartSidebar';

const ProductsPage = () => {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);

  useEffect(() => {
    fetch(`${API}/products`)
      .then(res => res.json())
      .then(data => setProducts(data));
  }, []);

  const addToCart = (product) => {
    const existing = cart.find(i => i._id === product._id);
    if (existing) {
      setCart(cart.map(i => i._id === product._id ? { ...i, qty: i.qty + 1 } : i));
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
  };

  return (
    <div style={{ display:'flex' }}>
      <div style={{ flex:1, padding:'20px' }}>
        <h2>Products</h2>
        <div style={{ display:'flex', flexWrap:'wrap' }}>
          {products.map(p => (
            <ProductCard key={p._id} product={p} onAddToCart={addToCart} />
          ))}
        </div>
      </div>
      <CartSidebar cart={cart} onOrderPlaced={() => setCart([])} />
    </div>
  );
};

export default ProductsPage;