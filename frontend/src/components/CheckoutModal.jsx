import React, { useState } from 'react';

export default function CheckoutModal({ open, onClose, total, onSubmit, receipt }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  if (!open) return null;

  async function handleSubmit(e){
    e.preventDefault();
    await onSubmit({ name, email });
    setName(''); setEmail('');
  }

  return (
    <div style={{
      position:'fixed', inset:0, display:'flex', alignItems:'center', justifyContent:'center', background:'rgba(0,0,0,0.4)', zIndex:1000
    }}>
      <div style={{width:420, background:'#fff', padding:20, borderRadius:12}}>
        <h3>Checkout</h3>
        {receipt ? (
          <div>
            <h4>Receipt</h4>
            <div>ID: {receipt.id}</div>
            <div>Total: ₹{receipt.total}</div>
            <div>Time: {new Date(receipt.timestamp).toLocaleString()}</div>
            <button onClick={onClose} style={{marginTop:12}}>Close</button>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div style={{marginBottom:8}}>
              <label>Name</label><br/>
              <input style={{width:'100%', padding:8}} value={name} onChange={e=>setName(e.target.value)} required />
            </div>
            <div style={{marginBottom:8}}>
              <label>Email</label><br/>
              <input style={{width:'100%', padding:8}} value={email} onChange={e=>setEmail(e.target.value)} type="email" required />
            </div>
            <div style={{textAlign:'right'}}>
              <div style={{marginBottom:8}}>Total: ₹{total}</div>
              <button type="submit" style={{padding:'8px 12px', background:'#16a34a', color:'#fff', border:0, borderRadius:8}}>Pay</button>
              <button type="button" onClick={onClose} style={{marginLeft:8}}>Cancel</button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
