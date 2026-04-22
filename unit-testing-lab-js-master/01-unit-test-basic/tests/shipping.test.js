import { describe, it, expect } from 'vitest';
import { calculateShipping } from '../src/shipping';

describe('calculateShipping()', () => {
  it('deve retornar 10 para peso até 1kg', () => {
    expect(calculateShipping(0.5)).toBe(10);
    expect(calculateShipping(1)).toBe(10); 
  });

  it('deve retornar 20 para peso entre 1kg e 5kg', () => {
    expect(calculateShipping(2)).toBe(20);
    expect(calculateShipping(5)).toBe(20); 
  });

  it('deve retornar 40 para peso acima de 5kg', () => {
    expect(calculateShipping(5.1)).toBe(40);
  });

  it('deve lançar erro quando o peso é zero ou negativo', () => {
    expect(() => calculateShipping(0)).toThrow("Peso inválido");
    expect(() => calculateShipping(-5)).toThrow("Peso inválido");
  });
});