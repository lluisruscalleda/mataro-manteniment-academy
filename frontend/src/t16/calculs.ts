type Limit = { min: number; max: number; decimals: number }

export const limits = {
  nombre: { min: 1, max: 1000, decimals: 0 },
  flux: { min: 0, max: 1_000_000, decimals: 2 },
  superficie: { min: 0.01, max: 100_000, decimals: 2 },
  factor: { min: 0, max: 1, decimals: 3 },
  potencia: { min: 0, max: 10_000, decimals: 2 },
  hores: { min: 0, max: 8760, decimals: 2 },
} satisfies Record<string, Limit>

export type Magnitud = keyof typeof limits

export function llegir(text: string, tipus: Magnitud): number | null {
  const { min, max, decimals } = limits[tipus]
  const net = text.trim().replace(',', '.')
  if (!/^(?:\d+|\d*\.\d+)$/.test(net)) return null
  if ((net.split('.')[1]?.length ?? 0) > decimals) return null
  const valor = Number(net)
  return valor >= min && valor <= max ? valor : null
}

type Sala = { nombre: string; flux: string; superficie: string; fu: string; fm: string }
type Escenari = { nombre: string; potencia: string; hores: string }

export function illuminancia(sala: Sala) {
  const n = llegir(sala.nombre, 'nombre')
  const flux = llegir(sala.flux, 'flux')
  const s = llegir(sala.superficie, 'superficie')
  const fu = llegir(sala.fu, 'factor')
  const fm = llegir(sala.fm, 'factor')
  if (n === null || flux === null || s === null || fu === null || fm === null) return null
  const emes = n * flux
  const incident = emes * fu
  const mantingut = incident * fm
  return { emes, incident, mantingut, inicial: incident / s, mitjana: mantingut / s }
}

export function consum(escenari: Escenari) {
  const n = llegir(escenari.nombre, 'nombre')
  const p = llegir(escenari.potencia, 'potencia')
  const h = llegir(escenari.hores, 'hores')
  if (n === null || p === null || h === null) return null
  // Centèsimes de W i d’hora: el producte màxim queda dins dels enters segurs.
  const centiwatts = n * Math.round(p * 100)
  const unitats = centiwatts * Math.round(h * 100)
  return { watts: centiwatts / 100, kWh: unitats / 10_000_000, unitats }
}

export function estalvi(base: Escenari, proposta: Escenari) {
  const abans = consum(base)
  const despres = consum(proposta)
  if (!abans || !despres) return null
  const canvi = abans.unitats - despres.unitats
  return {
    kWh: canvi / 10_000_000,
    percentatge: abans.unitats === 0 ? null : (canvi / abans.unitats) * 100,
  }
}

const normal = new Intl.NumberFormat('ca-ES', { maximumFractionDigits: 2 })
const petit = new Intl.NumberFormat('ca-ES', { maximumSignificantDigits: 3 })

export function format(valor: number): string {
  return (Math.abs(valor) < 0.01 ? petit : normal).format(valor)
}
