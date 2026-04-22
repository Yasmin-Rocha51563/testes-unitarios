import { describe, it, expect } from 'vitest';
import { applyDiscount } from '../src/discount';

describe('applyDiscount()', () => {
  it('deve retornar o preço com desconto aplicado corretamente', () => {
    expect(applyDiscount(100, 15)).toBe(85);
  });

  it('deve retornar o preço original quando o desconto é 0%', () => {
    expect(applyDiscount(50, 0)).toBe(50);
  });

  it('deve retornar zero quando o desconto é 100%', () => {
    expect(applyDiscount(200, 100)).toBe(0);
  });

  it('deve lançar erro quando o desconto é negativo', () => {
    expect(() => applyDiscount(100, -1)).toThrow("Desconto inválido");
  });

  it('deve lançar erro quando o desconto é maior que 100%', () => {
    expect(() => applyDiscount(100, 101)).toThrow("Desconto inválido");
  });
});