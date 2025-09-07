'use client';
import products from "@/../data/products.json";
import { useEffect, useState } from "react";
import Link from "next/link";

type Item = { slug:string, qty:number };

export default function CartPage() {
  const [items, setItems] = useState<Item[]>([]);

  useEffect(()=>{
    const params = new URLSearchParams(window.location.search);
    const toAdd = params.get('add');
    const stored = localStorage.getItem('cart');
    let cart: Item[] = stored ? JSON.parse(stored) : [];
    if(toAdd){
      const ex = cart.find(i=>i.slug===toAdd);
      if(ex) ex.qty += 1; else cart.push({slug: toAdd, qty: 1});
      localStorage.setItem('cart', JSON.stringify(cart));
      params.delete('add');
      window.history.replaceState({}, "", "/cart");
    }
    setItems(cart);
  }, []);

  const remove = (slug:string)=>{
    const cart = items.filter(i=>i.slug!==slug);
    setItems(cart);
    localStorage.setItem('cart', JSON.stringify(cart));
  };

  const total = items.reduce((sum, it)=>{
    const p = (products as any[]).find(p=>p.slug===it.slug);
    return sum + (p? p.price*it.qty : 0);
  }, 0);

  const handleCheckout = async()=>{
    const res = await fetch('/api/checkout', {
      method: 'POST',
      headers: {'Content-Type':'application/json'},
      body: JSON.stringify({ items })
    });
    const data = await res.json();
    if(data.url){
      window.location.href = data.url;
    } else {
      alert(data.error || 'خطا در ایجاد پرداخت');
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">سبد خرید</h1>
      <div className="card">
        {items.length===0 ? (
          <p>سبد خرید خالی است. <Link className="underline" href="/">بازگشت به فروشگاه</Link></p>
        ) : (
          <ul className="space-y-3">
            {items.map(it=>{
              const p = (products as any[]).find(p=>p.slug===it.slug);
              if(!p) return null;
              return (
                <li key={it.slug} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <img src={p.image} alt={p.name} className="w-16 h-16 rounded-xl object-cover" />
                    <div>
                      <div className="font-semibold">{p.name}</div>
                      <div className="text-sm opacity-80">{it.qty} × {p.price.toLocaleString('fa-IR')} تومان</div>
                    </div>
                  </div>
                  <button className="btn" onClick={()=>remove(it.slug)}>حذف</button>
                </li>
              );
            })}
          </ul>
        )}
      </div>
      {items.length>0 && (
        <div className="flex gap-4 items-center">
          <div className="text-lg">مجموع: <span className="font-bold">{total.toLocaleString('fa-IR')} تومان</span></div>
          <button className="btn" onClick={handleCheckout}>ادامه به پرداخت</button>
        </div>
      )}
    </div>
  );
}
