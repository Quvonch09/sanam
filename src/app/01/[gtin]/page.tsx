import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { barcodeProducts, findBarcodeProduct } from '@/data/barcodeProducts';

type PageProps = {
  params: Promise<{ gtin: string }>;
};

export const dynamic = 'force-static';
export const dynamicParams = false;
const priceUzs = 180000;

export function generateStaticParams() {
  return barcodeProducts.flatMap(({ gtin }) => [
    { gtin: `0${gtin}` }, // GS1 Digital Link requires GTIN values padded to 14 digits.
    { gtin }, // Keep a 13-digit path available for legacy integrations.
  ]);
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { gtin } = await params;
  const product = findBarcodeProduct(gtin);
  const canonicalUrl = product ? `https://www.sanamfactory.uz/01/0${product.gtin}` : undefined;
  const title = product ? `${product.name} — GTIN 0${product.gtin} | SANAM` : 'Mahsulot topilmadi | SANAM';
  const description = product
    ? `${product.name}. EAN-13: ${product.gtin}. GTIN-14: 0${product.gtin}. O‘lchami: ${product.size}.`
    : 'SANAM mahsulot barkodi.';

  return {
    title,
    description,
    alternates: canonicalUrl ? { canonical: canonicalUrl } : undefined,
    openGraph: canonicalUrl
      ? { title, description, url: canonicalUrl, siteName: 'SANAM Factory', locale: 'uz_UZ', type: 'website' }
      : undefined,
    twitter: { card: 'summary', title, description },
  };
}

export default async function BarcodeProductPage({ params }: PageProps) {
  const { gtin } = await params;
  const product = findBarcodeProduct(gtin);
  if (!product) notFound();
  const canonicalUrl = `https://www.sanamfactory.uz/01/0${product.gtin}`;
  const variants = barcodeProducts.filter((item) => item.name === product.name && item.brand === product.brand && item.gtin !== product.gtin);
  const productStructuredData = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    '@id': `${canonicalUrl}#product`,
    url: canonicalUrl,
    name: product.name,
    description: `${product.name}, ${product.size}-o‘lcham. ${product.description}`,
    brand: { '@type': 'Brand', name: product.brand },
    gtin13: product.gtin,
    gtin14: `0${product.gtin}`,
    size: product.size,
    offers: {
      '@type': 'Offer',
      url: canonicalUrl,
      priceCurrency: 'UZS',
      price: priceUzs,
      availability: 'https://schema.org/InStock',
    },
    ...(product.images?.length ? { image: product.images.map((image) => `https://www.sanamfactory.uz${image}`) } : {}),
    additionalProperty: {
      '@type': 'PropertyValue',
      name: 'GS1 subtype',
      value: product.subtype,
    },
  };

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 text-slate-900 sm:py-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productStructuredData).replace(/</g, '\\u003c') }}
      />
      <article className="mx-auto max-w-xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl">
        <header className="bg-[#1E1A5B] px-6 py-5 text-white sm:px-8">
          <Link href="/" className="text-xl font-black tracking-[0.2em] text-[#FFC107]">SANAM</Link>
          <p className="mt-1 text-sm text-slate-200">Tikuvchilik fabrikasi mahsuloti</p>
        </header>

        <section className="space-y-6 p-6 sm:p-8">
          {product.images && product.images.length > 0 && (
            <div className="space-y-3" aria-label="Mahsulot rasmlari">
              <div className="overflow-hidden rounded-2xl bg-slate-50 p-3">
                <img
                  src={product.images[0]}
                  alt={`${product.name} — asosiy rasm`}
                  className="mx-auto max-h-[34rem] w-full object-contain"
                />
              </div>
              {product.images.length > 1 && (
                <div className="grid grid-cols-3 gap-3">
                  {product.images.slice(1).map((image, index) => (
                    <div key={image} className="overflow-hidden rounded-xl bg-slate-50 p-2">
                      <img
                        src={image}
                        alt={`${product.name} — qo‘shimcha rasm ${index + 1}`}
                        className="h-36 w-full object-contain sm:h-44"
                        loading="lazy"
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-amber-700">Mahsulot ma’lumoti</p>
            <h1 className="mt-2 text-2xl font-black leading-tight text-[#1E1A5B] sm:text-3xl">{product.name}</h1>
            <p className="mt-3 leading-relaxed text-slate-600">{product.description} Ushbu variant o‘lchami: {product.size}.</p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-2xl bg-slate-50 p-4">
              <p className="text-xs font-semibold text-slate-500">O‘lcham</p>
              <p className="mt-1 text-2xl font-black text-[#1E1A5B]">{product.size}</p>
            </div>
            <div className="rounded-2xl bg-slate-50 p-4">
              <p className="text-xs font-semibold text-slate-500">Brend</p>
              <p className="mt-2 font-bold">{product.brand}</p>
            </div>
          </div>

          <div className="rounded-2xl bg-amber-50 p-4">
            <p className="text-xs font-semibold text-slate-500">Narx</p>
            <p className="mt-1 text-xl font-black text-[#1E1A5B]">{new Intl.NumberFormat('uz-UZ').format(priceUzs)} so‘m</p>
            <p className="mt-1 text-sm font-semibold text-green-700">Sotuvda mavjud</p>
          </div>

          <dl className="space-y-3 border-t border-slate-100 pt-5 text-sm">
            <div className="flex flex-col gap-1 sm:flex-row sm:justify-between">
              <dt className="text-slate-500">EAN-13 barkod</dt>
              <dd className="font-mono font-bold tracking-wide">{product.gtin}</dd>
            </div>
            <div className="flex flex-col gap-1 sm:flex-row sm:justify-between">
              <dt className="text-slate-500">GTIN-14</dt>
              <dd className="font-mono font-bold tracking-wide">0{product.gtin}</dd>
            </div>
            <div className="flex flex-col gap-1 sm:flex-row sm:justify-between">
              <dt className="text-slate-500">Mahsulot kodi</dt>
              <dd className="font-mono font-bold">{product.subtype}</dd>
            </div>
          </dl>

          {variants.length > 0 && (
            <nav aria-label="Boshqa o‘lchamlar" className="border-t border-slate-100 pt-5">
              <h2 className="font-bold text-[#1E1A5B]">Boshqa o‘lchamlar</h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {variants.map((variant) => (
                  <Link key={variant.gtin} href={`/01/0${variant.gtin}`} className="rounded-lg border border-slate-200 px-3 py-2 text-sm font-semibold text-[#1E1A5B] hover:border-amber-400">
                    {variant.size}
                  </Link>
                ))}
              </div>
            </nav>
          )}

          <Link href="/#contact" className="block rounded-xl bg-[#FFC107] px-5 py-4 text-center font-extrabold text-[#1E1A5B] transition hover:bg-amber-400">
            SANAM bilan bog‘lanish
          </Link>
          <p className="text-center text-xs text-slate-400">Rasmiy mahsulot ma’lumoti — sanamfactory.uz</p>
        </section>
      </article>
    </main>
  );
}
