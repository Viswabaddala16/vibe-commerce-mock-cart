import React, {useState} from 'react';

export default function ProductCard({ product, onAdd }) {
  const [qty, setQty] = useState(1);
  return (
    <div className="card">
      <div style={{minHeight:60}}>
        <h3>{product.name}</h3>
        <div className="price">₹ {product.price}</div>
        <div style={{fontSize:13, color:'#718096'}}>{product.description}</div>
      </div>
      <div style={{marginTop:'auto', display:'flex', gap:8, alignItems:'center'}}>
        <input type="number" min="1" value={qty} onChange={e => setQty(Math.max(1, Number(e.target.value||1)))} style={{width:70, padding:8, borderRadius:8, border:'1px solid #eee'}} />
        <button onClick={()=>onAdd(product._id, qty)}>Add to cart</button>
      </div>
    </div>
  );
}
