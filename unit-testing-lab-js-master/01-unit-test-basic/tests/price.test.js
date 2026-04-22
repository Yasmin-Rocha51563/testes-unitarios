import { describe, it, expect } from 'vitest';
import { calculateTotal } from '../src/price'; 

describe('calculateTotal()', () => {
  it('deve retornar o total correto para valores válidos', () => {
    expect(calculateTotal(10, 2)).toBe(20);
  });

  it('deve retornar o total correto para valores decimais', () => {
    expect(calculateTotal(2.5, 4)).toBe(10);
  });

  it('deve lançar erro quando o preço é zero ou negativo', () => {
    expect(() => calculateTotal(0, 5)).toThrow("Preço inválido");
    expect(() => calculateTotal(-1, 5)).toThrow("Preço inválido");
  });

  it('deve lançar erro quando a quantidade é zero ou negativa', () => {
    expect(() => calculateTotal(10, 0)).toThrow("Quantidade inválida");
    expect(() => calculateTotal(10, -2)).toThrow("Quantidade inválida");
  });
});