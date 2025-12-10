interface RoundChargeableWeight {
  productType: string;
  rule: number;
  chargeableWeight: number;
}

const convertByRules = (fractionRule = 0.31, weightNumber = 0) => {
  const fraction = weightNumber % 1;

  if (Number(fraction.toFixed(2)) >= fractionRule) {
    return Math.ceil(weightNumber);
  }

  return Math.floor(weightNumber);
};

const convertRound0point5 = ({ chargeableWeight }: RoundChargeableWeight) =>
  Math.ceil(chargeableWeight * 2) / 2;

export const getRoundedChargeableWeightByRules = (
  params: RoundChargeableWeight
): number => {
  const { productType, rule, chargeableWeight } = params;

  const is0point5 =
    productType.match(/INTERPACK|INTERPACKMAXI/gi) && rule === 0.5;

  if (is0point5) {
    return Math.max(1, convertRound0point5(params));
  }

  return Math.max(1, convertByRules(rule, chargeableWeight));
};
