import ProductCard from "@/components/ProductCard";
import products from "@/../data/products.json";

export default function Home() {
  return (
    <div className="space-y-6">
      <section className="card p-8 text-center">
        <h1 className="text-4xl font-extrabold mb-3">گل بانو — لوکس و لاکچری</h1>
        <p className="opacity-80">کیک‌ها و شیرینی‌های دست‌ساز با مواد اولیه ممتاز و طراحی خاص</p>
      </section>
      <section>
        <h2 className="text-2xl font-bold mb-4">پرطرفدارها</h2>
        <div className="grid">
          {products.map((p:any)=>(<ProductCard key={p.id} product={p} />))}
        </div>
      </section>
    </div>
  );
}
