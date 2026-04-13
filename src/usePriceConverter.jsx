const intl = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

export const usePriceConverter = (price) => intl.format(price);
