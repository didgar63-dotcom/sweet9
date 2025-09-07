import products from "@/../data/products.json";
import Link from "next/link";

export function generateStaticParams() {
  return (products as any[]).map((p:any)=>({ slug: p.slug }));
}

export default function ProductPage({params}:{params:{slug:string}}) {
  const product = (products as any[]).find(p=>p.slug===params.slug);
  if(!product) return <div className="card">محصول یافت نشد.</div>;
  return (
    <div className="grid md:grid-cols-2 gap-8">
      <div className="card">
        <img src={product.image} alt={product.name} className="w-full rounded-2xl" />
      </div>
      <div className="card space-y-4">
        <h1 className="text-3xl font-extrabold">{product.name}</h1>
        <div className="price">{product.price.toLocaleString('fa-IR')} تومان</div>
        <form action="/cart" method="GET">
          <input type="hidden" name="add" value={product.slug} />
          <button className="btn" type="submit">افزودن به سبد</button>
        </form>
        <Link className="btn" href="/cart">مشاهده سبد خرید</Link>
      </div>
    </div>
  );
}
