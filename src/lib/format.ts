export const formatSom = (value: number) =>
  `${new Intl.NumberFormat("uz-UZ").format(Math.round(value)).replace(/\u00A0/g, " ")} so'm`;

export const deliveryFeeForDistance = (km: number) => {
  if (km <= 0) return 0;
  if (km <= 3) return 10000;
  if (km <= 5) return 15000;
  return 20000;
};

export const isValidUzPhone = (phone: string) => {
  const digits = phone.replace(/\D/g, "");
  return /^998\d{9}$/.test(digits) || /^\d{9}$/.test(digits);
};
