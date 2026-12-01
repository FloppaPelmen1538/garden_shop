const moneyFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  minimumFractionDigits: 2,
  trailingZeroDisplay: 'stripIfInteger',
  maximumFractionDigits: 2,
});

export const formatMoney = (value) => moneyFormatter.format(value);
export const hasDiscount = (product) =>
  product.discont_price != null && product.discont_price < product.price;
export const effectivePrice = (product) =>
  hasDiscount(product) ? product.discont_price : product.price;
export const discountPercent = (product) =>
  Math.round((1 - effectivePrice(product) / product.price) * 100);

export function filterProducts(products, { min, max, discounted, sort }) {
  const result = products.filter((product) => {
    const price = effectivePrice(product);
    return (
      (!discounted || hasDiscount(product)) &&
      (min === '' || price >= Number(min)) &&
      (max === '' || price <= Number(max))
    );
  });

  if (sort === 'newest')
    return result.sort(
      (a, b) =>
        Date.parse(b.createdAt) - Date.parse(a.createdAt) || b.id - a.id,
    );
  if (sort === 'price-asc')
    return result.sort((a, b) => effectivePrice(a) - effectivePrice(b));
  if (sort === 'price-desc')
    return result.sort((a, b) => effectivePrice(b) - effectivePrice(a));
  return result;
}
