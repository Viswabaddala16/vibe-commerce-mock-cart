import React from 'react';

export default function CartView({ cart, onRemove, onUpdate, onCheckout }) {
  const items = cart.items || [];
  return (
    <div>
      <h2>Your Cart</h2>
      <div className="cart-card" style={{marginTop:12}}>
        {items.length === 0 && <div style={{padding:12}}>Cart is empty</div>}
        {items.map(it => (
          <div className="cart-item" key={it._id}>
            <div style={{flex:1}}>
              <div style={{fontWeight:700}}>{it.product?.name}</div>
              <div style={{fontSize:13, color:'#718096'}}>₹{it.product?.price} x {it.qty} = ₹{it.product?.price * it.qty}</div>
            </div>
            <div style={{display:'flex', gap:8, alignItems:'center'}}>
              <div className="qty">
                <button className="small-btn" onClick={()=> onUpdate(it._id, Math.max(1, it.qty-1))}>-</button>
                <div style={{minWidth:26, textAlign:'center'}}>{it.qty}</div>
                <button className="small-btn" onClick={()=> onUpdate(it._id, it.qty+1)}>+</button>
              </div>
              <button className="small-btn" onClick={()=> onRemove(it._id)}>Remove</button>
            </div>
          </div>
        ))}
        <div style={{padding:10, textAlign:'right', fontWeight:700}}>Total: ₹{cart.total || 0}</div>
        <button className="checkout-btn" onClick={onCheckout}>Checkout</button>
      </div>
    </div>
  );
}
