import { describe, it, expect } from 'vitest';
import { validateProduct } from '../src/product';

describe('validateProduct()', () => {
  it('deve retornar true para um produto válido', () => {
    const p = { name: "Monitor", price: 200, stock: 5 };
    expect(validateProduct(p)).toBe(true);
  });

  it('deve lançar erro quando o nome está ausente ou vazio', () => {
    expect(() => validateProduct({ price: 10, stock: 1 })).toThrow("Nome obrigatório");
  });

  it('deve lançar erro quando o preço é zero ou negativo', () => {
    expect(() => validateProduct({ name: "A", price: 0, stock: 1 })).toThrow("Preço inválido");
  });

  it('deve lançar erro quando o estoque é negativo', () => {
    expect(() => validateProduct({ name: "A", price: 10, stock: -1 })).toThrow("Estoque inválido");
  });

  it('deve aceitar estoque zero', () => {
    expect(validateProduct({ name: "A", price: 10, stock: 0 })).toBe(true);
  });
});