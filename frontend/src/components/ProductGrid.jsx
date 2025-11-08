import React from 'react';
import ProductCard from './ProductCard';

export default function ProductGrid({ products, onAdd }) {
  return (
    <div>
      <h2>Products</h2>
      <div className="grid" style={{marginTop:12}}>
        {products.map(p => <ProductCard key={p._id} product={p} onAdd={onAdd} />)}
      </div>
    </div>
  );
}
