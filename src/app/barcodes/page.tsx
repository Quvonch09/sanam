import type { Metadata } from 'next';
import Link from 'next/link';
import { barcodeProducts } from '@/data/barcodeProducts';

export const metadata: Metadata = {
  title: 'Mahsulot barkodlari | SANAM',
  description: 'SANAM mahsulotlari va ularning GTIN-14 barkodlari katalogi.',
  alternates: { canonical: 'https://www.sanamfactory.uz/barcodes' },
};

export default function BarcodesPage() {
  return (
    <main className="min-h-screen bg-slate-50 px-4 py-12 text-slate-900">
      <div className="mx-auto max-w-3xl">
        <Link href="/" className="font-bold text-indigo-900">SANAM</Link>
        <h1 className="mt-6 text-3xl font-black text-indigo-950">Mahsulot barkodlari</h1>
        <ul className="mt-6 space-y-3">
          {barcodeProducts.map((product) => (
            <li key={product.gtin} className="rounded-xl bg-white p-4 shadow-sm">
              <Link href={`/01/0${product.gtin}`} className="font-semibold text-indigo-900 underline">
                {product.name} — {product.size} — GTIN-14 0{product.gtin}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
