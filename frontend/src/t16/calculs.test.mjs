import test from 'node:test'
import assert from 'node:assert/strict'
import { consum, estalvi, format, illuminancia, llegir } from './calculs.ts'

const sala = { nombre: '8', flux: '3000', superficie: '48', fu: '0,60', fm: '0.80' }
const base = { nombre: '20', potencia: '40', hores: '2500' }
const proposta = { nombre: '20', potencia: '30', hores: '2000' }

test('decimals catalans, punt, espais i límits de precisió', () => {
  assert.equal(llegir(' ,125 ', 'factor'), 0.125)
  assert.equal(llegir('1.000', 'factor'), 1)
  assert.equal(llegir('0', 'factor'), 0)
  for (const text of ['', ' ', '0,', 'e2', '1e2', '0,1.2', '-1', '1.001', '0.1234', 'Infinity', 'NaN']) {
    assert.equal(llegir(text, 'factor'), null, text)
  }
})

test('exemple de la sala: no es confon emissió, incidència i manteniment', () => {
  assert.deepEqual(illuminancia(sala), {
    emes: 24000, incident: 14400, mantingut: 11520, inicial: 300, mitjana: 240,
  })
  assert.equal(illuminancia({ ...sala, fm: '0' }).mitjana, 0)
  assert.equal(illuminancia({ ...sala, fu: '1', fm: '1' }).mitjana, 500)
})

test('evita divisions per zero, quantitats no enteres i valors fora del taller', () => {
  for (const dades of [{ superficie: '0' }, { superficie: '100001' }, { flux: '-1' },
    { nombre: '0' }, { nombre: '1,1' }, { nombre: '1001' }, { fu: '75' }, { fm: '' }]) {
    assert.equal(illuminancia({ ...sala, ...dades }), null)
  }
  assert.equal(consum({ ...base, hores: '8760,01' }), null)
  assert.equal(consum({ ...base, potencia: '10001' }), null)
  assert.equal(estalvi(base, { ...proposta, hores: '-3' }), null)
})

test('potència, energia i variacions de servei anuals', () => {
  assert.equal(consum(base).watts, 800)
  assert.equal(consum(base).kWh, 2000)
  assert.deepEqual(estalvi(base, proposta), { kWh: 800, percentatge: 40 })
  assert.deepEqual(estalvi(base, base), { kWh: 0, percentatge: 0 })
  assert.deepEqual(estalvi({ nombre: '15', potencia: '32', hores: '1500' },
    { nombre: '12', potencia: '30', hores: '2200' }), { kWh: -72, percentatge: -10 })
})

test('una base sense consum no permet calcular un percentatge', () => {
  const zero = { ...base, hores: '0' }
  assert.deepEqual(estalvi(zero, proposta), { kWh: -1200, percentatge: null })
  assert.deepEqual(estalvi(zero, zero), { kWh: 0, percentatge: null })
  assert.deepEqual(estalvi(base, zero), { kWh: 2000, percentatge: 100 })
})

test('precisió: no arrodoneix els consums abans de restar', () => {
  const petit = { nombre: '1', potencia: '0,03', hores: '0,01' }
  assert.equal(estalvi(petit, { ...petit, potencia: '0,02' }).kWh, 0.0000001)
  assert.equal(format(0.0000001), '0,0000001')
  assert.equal(format(12.456), '12,46')
  assert.equal(estalvi({ ...petit, nombre: '3' }, { ...petit, potencia: '0,09' }).kWh, 0)
})

test('els extrems admesos donen valors finits i productes enters exactes', () => {
  const maxim = consum({ nombre: '1000', potencia: '10000', hores: '8760' })
  assert.ok(Number.isSafeInteger(maxim.unitats))
  assert.equal(maxim.kWh, 87600000)
  assert.equal(illuminancia({ nombre: '1000', flux: '1000000', superficie: '0,01', fu: '1', fm: '1' }).mitjana, 1e11)
})
