import { test } from 'node:test';
import assert from 'node:assert/strict';
import { gastos } from '../src/datos.js';
import * as a from '../src/analizador.js';

test('Validación', () => {
    assert.equal(a.validarGastos(gastos), true);
    assert.throws(() => a.validarGastos(null));
    assert.throws(() => a.validarGastos([gastos[0], gastos[0]]));
    assert.throws(() => a.validarGastos([{...gastos[0], valor: Infinity}]));
});
test('Total y promedio', () => {
    assert.equal(a.calcularTotal(gastos), 1650000);
    assert.equal(a.calcularPromedio(gastos), 1650000 / 9);
});
test('Mayor y menor', () => {
    assert.equal(a.obtenerGastoMayor(gastos).valor, 300000);
    assert.equal(a.obtenerGastoMenor(gastos).valor, 100000);
});
test('Categorías', () => {
    assert.equal(a.calcularTotalesPorCategoria(gastos)['Alimentación'], 450000);
    assert.deepEqual(a.obtenerCategoriaMasCostosa(gastos), {categoria: 'Alimentación', total: 450000});
});
test('Búsqueda', () => {
    assert.equal(a.buscarGastoPorId(gastos, 7).id, 7);
    assert.equal(a.buscarGastoPorId(gastos, 99), null);
});
test('Arreglo vacío', () => {
    assert.equal(a.calcularTotal([]), 0);
    assert.equal(a.calcularPromedio([]), 0);
    assert.equal(a.obtenerGastoMayor([]), null);
    assert.equal(a.obtenerGastoMenor([]), null);
    assert.equal(a.obtenerCategoriaMasCostosa([]), null);
});
