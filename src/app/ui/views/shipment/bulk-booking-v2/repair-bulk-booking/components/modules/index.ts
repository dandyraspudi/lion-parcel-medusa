export const maxLengthWeight = (value: any) => {
  if (Number(value) >= 150) return 3;
  else if (Number(value.split(",")[0]) < 10) return 4;
  else if (Number(value.split(",")[0]) < 100) return 5;
  return 6;
};
