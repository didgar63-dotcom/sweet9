import Link from 'next/link';
export default function ProductCard({product}:{product:any}) {
  return (
    <div className="card">
      <div className="overflow-hidden rounded-2xl mb-3 bg-white/5">
        <img src={product.image} alt={product.name} className="w-full aspect-[4/3] object-cover" />
      </div>
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-bold">{product.name}</h3>
          <div className="price">{product.price.toLocaleString('fa-IR')} تومان</div>
        </div>
        <Link href={`/product/${product.slug}`} className="btn">مشاهده</Link>
      </div>
    </div>
  );
}
