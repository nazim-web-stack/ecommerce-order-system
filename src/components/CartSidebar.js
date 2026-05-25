import React from 'react';
import API, { authHeader } from '../utils/api';

const CartSidebar = ({ cart, onOrderPlaced }) => {
  const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);

  const placeOrder = async () => {
    try {
      const products = cart.map(i => ({ productId: i._id, quantity: i.qty }));

      const orderRes = await fetch(`${API}/orders`, {
        method: 'POST',
        headers: authHeader(),
        body: JSON.stringify({ products, totalAmount: total })
      });
      const orderData = await orderRes.json();
      if (!orderRes.ok) return alert(orderData.message);

      const orderId = orderData.order._id;

      await fetch(`${API}/payments`, {
        method: 'POST',
        headers: authHeader(),
        body: JSON.stringify({ orderId, amount: total })
      });

      alert('Order placed & Payment created!');
      onOrderPlaced();
    } catch (err) {
      alert('Error placing order');
    }
  };

  return (
    <div style={styles.sidebar}>
      <h3>🛒 Cart</h3>
      {cart.length === 0 && <p>Cart is empty</p>}
      {cart.map((item, i) => (
        <div key={i} style={styles.item}>
          <span>{item.name}</span>
          <span> x{item.qty} = Rs.{item.price * item.qty}</span>
        </div>
      ))}
      {cart.length > 0 && (
        <>
          <hr />
          <p><strong>Total: Rs. {total}</strong></p>
          <button onClick={placeOrder} style={styles.btn}>Place Order</button>
        </>
      )}
    </div>
  );
};

const styles = {
  sidebar: { width:'250px', padding:'15px', backgroundColor:'#f8f8f8',
    borderLeft:'2px solid #ddd', minHeight:'100vh' },
  item: { display:'flex', justifyContent:'space-between', marginBottom:'8px' },
  btn: { width:'100%', padding:'10px', backgroundColor:'#e94560',
    color:'white', border:'none', borderRadius:'5px', cursor:'pointer' }
};

export default CartSidebar;