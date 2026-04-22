import { describe, it, expect } from 'vitest';
import { calculateAverage, calculateDiscountedPrice } from '../src/businessLogic.js';

describe('Regras de Negócio (businessLogic)', () => {
  it('calculateAverage: deve calcular a média de vários valores', () => {
    expect(calculateAverage([10, 20, 30])).toBe(20);
    expect(calculateAverage([5, 5])).toBe(5);
  });

  it('calculateAverage: deve lançar erro para entradas vazias ou inválidas', () => {
    expect(() => calculateAverage([])).toThrow("Entrada inválida");
    expect(() => calculateAverage("não sou array")).toThrow("Entrada inválida");
  });

  it('calculateDiscountedPrice: deve aplicar descontos de 0% a 100%', () => {
    expect(calculateDiscountedPrice(100, 10)).toBe(90);
    expect(calculateDiscountedPrice(100, 0)).toBe(100);
    expect(calculateDiscountedPrice(100, 100)).toBe(0);
  });

  it('calculateDiscountedPrice: deve validar preço e percentual', () => {
    expect(() => calculateDiscountedPrice(-50, 10)).toThrow("Preço inválido");
    expect(() => calculateDiscountedPrice(100, 110)).toThrow("Desconto inválido");
  });
});