import React from 'react';

const ProductCard = ({ product, onAddToCart }) => {
  return (
    <div style={styles.card}>
      <h3>{product.name}</h3>
      <p>Category: {product.category}</p>
      <p>Price: <strong>Rs. {product.price}</strong></p>
      <p>Stock: {product.stock}</p>
      <button onClick={() => onAddToCart(product)} style={styles.btn}>
        Add to Cart
      </button>
    </div>
  );
};

const styles = {
  card: { border:'1px solid #ddd', borderRadius:'8px', padding:'15px',
    margin:'10px', width:'200px', boxShadow:'2px 2px 8px rgba(0,0,0,0.1)' },
  btn: { padding:'8px 16px', backgroundColor:'#1a1a2e', color:'white',
    border:'none', borderRadius:'5px', cursor:'pointer', marginTop:'8px' }
};

export default ProductCard;