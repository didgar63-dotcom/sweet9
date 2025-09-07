'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const pathname = usePathname();
  const Item = ({href, children}:{href:string, children:React.ReactNode}) => (
    <Link href={href} className={`px-4 py-2 rounded-xl ${pathname===href ? 'bg-white/10' : 'hover:bg-white/10'}`}>{children}</Link>
  );
  return (
    <header className="container flex items-center justify-between py-4">
      <Link href="/" className="text-2xl font-extrabold">گل بانو</Link>
      <nav className="flex gap-2">
        <Item href="/">خانه</Item>
        <Item href="/cart">سبد خرید</Item>
        <Item href="/checkout">پرداخت</Item>
        <Item href="/admin">ادمین</Item>
      </nav>
    </header>
  );
}
