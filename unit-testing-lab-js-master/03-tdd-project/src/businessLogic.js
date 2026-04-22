import { add, divide, multiply, subtract } from './coreMath.js';

export function calculateAverage(purchases) {
  if (!Array.isArray(purchases) || purchases.length === 0) {
    throw new Error("Entrada inválida");
  }
  
  const total = purchases.reduce((acc, val) => add(acc, val), 0);
  return divide(total, purchases.length);
}

export function calculateDiscountedPrice(price, discountPercent) {
  if (price <= 0) throw new Error("Preço inválido");
  if (discountPercent < 0 || discountPercent > 100) throw new Error("Desconto inválido");

  const ratio = divide(discountPercent, 100);
  const discountAmount = multiply(price, ratio);
  
  return subtract(price, discountAmount);
}