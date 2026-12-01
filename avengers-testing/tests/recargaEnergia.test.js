const { recargarEnergia } = require('../src/recargarEnergia');

test('recargarEnergia', () => {
    const resultado = recargarEnergia(50, 30);
    expect(resultado).toBe(80);
});

test('Recragar energia inicial', () => {
    const resultado = recargarEnergia(50, 10);
    expect(resultado).toBe(60);
});

test('Recragar energia inicial reconocimeinto', () => {
    const resultado = recargarEnergia(100, 15);
    expect(resultado).toBe(115);
});