export interface BarcodeProduct {
  gtin: string;
  size: string;
  name: string;
  description: string;
  brand: string;
  subtype: string;
  images?: string[];
}

// GTIN values transcribed from the GS1 Uzbekistan product sheet supplied by the user.
export const barcodeProducts: BarcodeProduct[] = [
  ...([
    ['4780051340237', '92-164'], ['4780051340244', '92-170'], ['4780051340251', '92-176'],
    ['4780051340268', '96-164'], ['4780051340275', '96-170'], ['4780051340282', '96-176'], ['4780051340299', '96-182'],
    ['4780051340305', '100-164'], ['4780051340312', '100-170'], ['4780051340329', '100-176'], ['4780051340336', '100-182'], ['4780051340343', '100-188'],
    ['4780051340350', '104-164'], ['4780051340367', '104-170'], ['4780051340374', '104-176'], ['4780051340381', '104-182'], ['4780051340398', '104-188'],
    ['4780051340404', '108-170'], ['4780051340411', '108-176'], ['4780051340428', '108-182'], ['4780051340435', '108-188'],
    ['4780051340442', '112-170'], ['4780051340459', '112-176'], ['4780051340466', '112-182'], ['4780051340473', '112-188'],
    ['4780051340480', '116-176'], ['4780051340497', '116-182'], ['4780051340503', '116-188'],
    ['4780051340510', '120-176'], ['4780051340527', '120-182'], ['4780051340534', '120-188'],
  ] as const).map(([gtin, size]) => ({
    gtin,
    size,
    name: 'Yashil rangli yozgi tantanali kostyum',
    description: 'Yashil rangli yozgi tantanali kostyum. Qadoq: polietilen paket, 1 komplekt.',
    brand: 'Sanam mchj',
    subtype: '10002102',
    images: ['/products/summer-suit/main.jpg'],
  })),
  { gtin: '4780051340541', size: '46', name: 'Ko‘k rangli denim ikki qismli komplekt', description: 'Jinsi matodan tikilgan ikki qismli komplekt.', brand: 'Sanam мчж', subtype: '10002102' },
  { gtin: '4780051340558', size: '48', name: 'Ko‘k rangli denim ikki qismli komplekt', description: 'Jinsi matodan tikilgan ikki qismli komplekt.', brand: 'Sanam мчж', subtype: '10002102' },
  { gtin: '4780051340565', size: '50', name: 'Ko‘k rangli denim ikki qismli komplekt', description: 'Jinsi matodan tikilgan ikki qismli komplekt.', brand: 'Sanam мчж', subtype: '10002102' },
  { gtin: '4780051340572', size: '52', name: 'Ko‘k rangli denim ikki qismli komplekt', description: 'Jinsi matodan tikilgan ikki qismli komplekt.', brand: 'Sanam мчж', subtype: '10002102' },
  { gtin: '4780051340589', size: '54', name: 'Ko‘k rangli denim ikki qismli komplekt', description: 'Jinsi matodan tikilgan ikki qismli komplekt.', brand: 'Sanam мчж', subtype: '10002102' },
  { gtin: '4780051340596', size: '56', name: 'Ko‘k rangli denim ikki qismli komplekt', description: 'Jinsi matodan tikilgan ikki qismli komplekt.', brand: 'Sanam мчж', subtype: '10002102' },
  {
    gtin: '4780051340602',
    size: '58',
    name: 'Ko‘k rangli denim ikki qismli komplekt',
    description: 'Jinsi matodan tikilgan ikki qismli komplekt.',
    brand: 'Sanam мчж',
    subtype: '10002102',
    images: [
      '/products/barcode-4780051340602/front-main.jpg',
      '/products/barcode-4780051340602/front-detail.jpg',
      '/products/barcode-4780051340602/back-view.jpg',
      '/products/barcode-4780051340602/model-view.jpg',
    ],
  },
];

export function normalizeGtin(value: string): string {
  const digits = value.replace(/\D/g, '');
  return digits.length === 14 && digits.startsWith('0') ? digits.slice(1) : digits;
}

export function findBarcodeProduct(value: string): BarcodeProduct | undefined {
  const gtin = normalizeGtin(value);
  return barcodeProducts.find((product) => product.gtin === gtin);
}
