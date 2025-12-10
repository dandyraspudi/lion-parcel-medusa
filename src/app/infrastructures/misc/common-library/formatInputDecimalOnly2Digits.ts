const formatDecimal2Digits = (value: string) => {
  return value
    .replace(/\./g, ",")
    .replace(/[^\d,]/g, "") // remove all except digit and comma
    .replace(/(,.*?),/g, "$1") // allow only one comma
    .replace(/^(\d*,?\d{0,2}).*$/, "$1"); // max 2 digits after comma
};

export default formatDecimal2Digits;
