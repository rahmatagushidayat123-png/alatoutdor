export const formatCurrency = (value) =>
  `Rp${Number(value || 0).toLocaleString("id-ID")}`;

export const toDateString = (date = new Date()) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(
    date.getDate(),
  ).padStart(2, "0")}`;