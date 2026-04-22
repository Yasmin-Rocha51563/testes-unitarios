import { describe, it, expect } from 'vitest';
import { add, subtract, multiply, divide } from '../src/coreMath.js';

describe('Motor Matemático (coreMath)', () => {
  it('add: deve somar positivos, negativos e zero', () => {
    expect(add(2, 3)).toBe(5);
    expect(add(-1, 1)).toBe(0);
    expect(add(0, 0)).toBe(0);
  });

  it('subtract: deve subtrair e retornar valores negativos se necessário', () => {
    expect(subtract(10, 5)).toBe(5);
    expect(subtract(5, 10)).toBe(-5);
    expect(subtract(0, 5)).toBe(-5);
  });

  it('multiply: deve multiplicar corretamente', () => {
    expect(multiply(4, 2)).toBe(8);
    expect(multiply(5, 0)).toBe(0);
    expect(multiply(-2, 3)).toBe(-6);
  });

  it('divide: deve dividir e lançar erro por zero', () => {
    expect(divide(10, 2)).toBe(5);
    expect(divide(5, 2)).toBe(2.5);
    expect(() => divide(10, 0)).toThrow("Divisão por zero");
  });
});