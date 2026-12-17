import { useEffect, useState } from 'react';
import { CartContext } from './cart-context';

const KEY = 'adam-ai-demo-cart-v1';

function restoreCart() {
  try {
    const saved = JSON.parse(sessionStorage.getItem(KEY) ?? '{}');
    return Object.fromEntries(Object.entries(saved).filter(([id, quantity]) =>
      /^[A-Za-z0-9_-]{1,80}$/.test(id) && Number.isSafeInteger(quantity) && quantity > 0 && quantity <= 1_000_000));
  } catch {
    return {};
  }
}

export default function CartProvider({children}) {
  const [quantities, setQuantities] = useState(restoreCart);
  useEffect(()=>{
    try {sessionStorage.setItem(KEY, JSON.stringify(quantities));} catch { /* storage may be disabled */ }
  },[quantities]);
  function change(product, delta) {
    const id = product.ProductId;
    const limit = product.InStock ? Number(product.StockQuantity) : 0;
    if (!Number.isSafeInteger(limit) || limit < 0) return;
    setQuantities(previous=>{
      const next = {...previous};
      const quantity = Math.max(0, Math.min(limit, (next[id] ?? 0) + delta));
      if (quantity > 0) next[id] = quantity;
      else delete next[id];
      return next;
    });
  }
  function remove(id) {
    setQuantities(previous => Object.fromEntries(Object.entries(previous).filter(([key]) => key !== id)));
  }
  const count = Object.values(quantities).reduce((sum,quantity)=>sum+quantity,0);
  return <CartContext.Provider value={{quantities,count,change,remove,clear:()=>setQuantities({})}}>{children}</CartContext.Provider>;
}
