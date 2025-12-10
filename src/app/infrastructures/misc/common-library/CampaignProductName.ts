const campaignProductName = (productName: string) => {
  const prefixProductName: string[] = ["REGPACK", "ONEPACK", "JAGOPACK"];
  return prefixProductName.includes(productName);
};
export default campaignProductName;
