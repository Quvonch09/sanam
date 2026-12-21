import { ScanClient } from './ScanClient';
import Link from 'next/link';
import { barcodeProducts } from '@/data/barcodeProducts';

export const metadata = {
  title: 'Barkod orqali mahsulotni topish | SANAM',
  description: 'Sanam mahsulotining EAN-13 barkodini skanerlab, mahsulot sahifasini oching.',
  alternates: { canonical: 'https://www.sanamfactory.uz/scan' },
};

export default function ScanPage() {
  return (
    <>
      <ScanClient />
      <section className="bg-slate-50 px-4 pb-12 text-slate-900" aria-labelledby="barcode-catalog">
        <div className="mx-auto max-w-3xl rounded-3xl border border-slate-200 bg-white p-6 sm:p-9">
          <h2 id="barcode-catalog" className="text-2xl font-black text-[#1E1A5B]">Mahsulotlar va barkodlar</h2>
          <p className="mt-2 text-sm text-slate-600">Mahsulot ma’lumotlarini ko‘rish uchun barkod yoki o‘lchamni tanlang.</p>
          <ul className="mt-6 divide-y divide-slate-100">
            {barcodeProducts.map((product) => (
              <li key={product.gtin}>
                <Link href={`/01/0${product.gtin}`} className="flex flex-wrap justify-between gap-x-4 gap-y-1 py-3 text-sm hover:text-amber-700">
                  <span>{product.name} — {product.size}</span>
                  <span className="font-mono font-bold">{product.gtin}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
