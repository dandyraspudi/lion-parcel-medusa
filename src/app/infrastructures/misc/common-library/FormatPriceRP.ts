import { configPrice } from "./modules/Price";

const formatPriceRP = (price: number, currency: "IDR" | "MYR" = "IDR") => {
  if (!price) return `${configPrice[currency]?.prefix}0`;
  const result = price.toLocaleString(configPrice[currency]?.locales, {
    numberingSystem: "latn"
  } as any);
  return `${configPrice[currency]?.prefix}${result}`;
};
export default formatPriceRP;
