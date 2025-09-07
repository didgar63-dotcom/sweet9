import { NextResponse } from "next/server";

export const runtime = 'nodejs';

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(()=>({items: []}));
    const items: Array<{slug:string, qty:number}> = body.items || [];
    const stripeSecret = process.env.STRIPE_SECRET_KEY;
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
    if(!stripeSecret){
      return NextResponse.json({ error: 'STRIPE_SECRET_KEY not set in env' }, { status: 500 });
    }

    const products: any[] = (await import('@/../data/products.json')).default as any[];
    const Stripe = (await import('stripe')).default;
    const stripe = new Stripe(stripeSecret, { apiVersion: '2022-11-15' });

    const line_items = items.map(it=>{
      const p = products.find(p=>p.slug===it.slug);
      if(!p) return null;
      return {
        quantity: it.qty,
        price_data: {
          currency: 'usd',
          product_data: { name: p.name },
          unit_amount: Math.max(50, Math.round(p.price/500)) * 100,
        }
      }
    }).filter(Boolean) as any[];

    if(line_items.length === 0){
      return NextResponse.json({ error: 'Cart is empty' }, { status: 400 });
    }

    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      line_items,
      success_url: `${siteUrl}/?success=1`,
      cancel_url: `${siteUrl}/cart`,
    });

    return NextResponse.json({ url: session.url });
  } catch (e:any) {
    return NextResponse.json({ error: e?.message || 'Internal error' }, { status: 500 });
  }
}
