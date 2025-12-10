export const formatInputNoDecimal = (value: string): string => {
  return value.split(/[,.]/, 1)[0];
}