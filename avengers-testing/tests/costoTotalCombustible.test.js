const { costoTotalCombustible } = require('../src/costoTotalCombustible');

test('costoTotalCombustible', () => {
    const resultado = costoTotalCombustible(50, 3, 0.15);
    expect(resultado).toBe(172.5);
});

test('Recragar combustible inicial', () => {
    const resultado = costoTotalCombustible(50, 10, 0.15);
    expect(resultado).toBe(575);
});

test('Recragar combustible inicial reconocimeinto', () => {
    const resultado = costoTotalCombustible(100, 15, 0.15);
    expect(resultado).toBe(1725);
});