import { useId, useState } from 'react'
import { consum, estalvi, format, illuminancia, llegir, limits, type Magnitud } from './calculs'
import './workshop.css'

const salaInicial = { nombre: '8', flux: '3000', superficie: '48', fu: '0,60', fm: '0,80' }
const baseInicial = { nombre: '20', potencia: '40', hores: '2500' }
const propostaInicial = { nombre: '20', potencia: '30', hores: '2000' }

type CampProps = {
  etiqueta: string
  tipus: Magnitud
  valor: string
  canvia: (valor: string) => void
}

function Camp({ etiqueta, tipus, valor, canvia }: CampProps) {
  const id = useId()
  const { min, max, decimals } = limits[tipus]
  const invalid = llegir(valor, tipus) === null
  return (
    <div className="t16-camp">
      <label htmlFor={id}>{etiqueta}</label>
      <input
        type="text"
        id={id}
        inputMode={decimals ? 'decimal' : 'numeric'}
        aria-describedby={`${id}-avis`}
        aria-invalid={invalid}
        value={valor}
        onChange={event => canvia(event.currentTarget.value)}
      />
      <small id={`${id}-avis`}>
        {invalid && 'Revisa el valor. '}
        {format(min)} – {format(max)} · {decimals ? `fins a ${decimals} decimals` : 'enter'}
      </small>
    </div>
  )
}

function Sala() {
  const [sala, setSala] = useState(salaInicial)
  const resultat = illuminancia(sala)
  const camp = (clau: keyof typeof sala) => ({
    valor: sala[clau],
    canvia: (valor: string) => setSala(anterior => ({ ...anterior, [clau]: valor })),
  })
  const fraccio = resultat?.emes ? resultat.mantingut / resultat.emes : 0
  return (
    <fieldset>
      <legend>Quanta llum arriba al pla?</legend>
      <p>Model simplificat d’interior amb lluminàries iguals, sense llum natural. Escriu els valors sense separador de milers; per als decimals, coma o punt.</p>
      <div className="t16-camps">
        <Camp etiqueta="Lluminàries (N)" tipus="nombre" {...camp('nombre')} />
        <Camp etiqueta="Flux per lluminària (lm)" tipus="flux" {...camp('flux')} />
        <Camp etiqueta="Superfície del pla (m²)" tipus="superficie" {...camp('superficie')} />
        <Camp etiqueta="Utilització (Fu)" tipus="factor" {...camp('fu')} />
        <Camp etiqueta="Manteniment (Fm)" tipus="factor" {...camp('fm')} />
      </div>
      <p>Fu és la fracció de flux de sortida que arriba al pla. Fm és la part que es conserva amb el temps. Per al 80 %, escriu 0,8.</p>
      <div className="t16-resultat" role="status" aria-atomic="true">
        {resultat ? (
          <>
            <svg viewBox="0 0 280 104" aria-hidden="true">
              <path fill="#163a39" d="M97 4h86v9H97z" />
              <path fill="#ffdc80" opacity={fraccio} d="M99 13h82l82 65H17z" />
              <path stroke="#826125" fill="none" strokeDasharray="4 4" d="M17 78l82-65h82l82 65" />
              <path stroke="#163a39" strokeWidth="2" d="M12 78h256" />
              <rect x="12" y="87" width="256" height="9" fill="#d2dfda" />
              <rect x="12" y="87" width={256 * fraccio} height="9" fill="#197363" />
            </svg>
            <div>
              <strong>{format(resultat.mitjana)} lx de mitjana mantinguda</strong>
              <p>Mitjana inicial: {format(resultat.inicial)} lx.</p>
              <p>Flux emès: {format(resultat.emes)} lm. Al pla: {format(resultat.incident)} lm inicials i {format(resultat.mantingut)} lm mantinguts.</p>
            </div>
          </>
        ) : <p>Revisa els camps marcats per obtenir la il·luminància.</p>}
      </div>
      <p>Em (lx) = N × flux × Fu × Fm / superfície. La barra mostra el flux mantingut respecte de l’emès, no la cobertura espacial. No acredita mínims, uniformitat ni conformitat.</p>
      <button type="button" onClick={() => setSala(salaInicial)}>Restableix la sala</button>
    </fieldset>
  )
}

type EscenariProps = {
  titol: string
  dades: typeof baseInicial
  canvia: (dades: typeof baseInicial) => void
}

function Escenari({ titol, dades, canvia }: EscenariProps) {
  const resultat = consum(dades)
  return (
    <fieldset>
      <legend>{titol}</legend>
      <Camp etiqueta="Equips" tipus="nombre" valor={dades.nombre} canvia={nombre => canvia({ ...dades, nombre })} />
      <Camp etiqueta="Potència per equip (W)" tipus="potencia" valor={dades.potencia} canvia={potencia => canvia({ ...dades, potencia })} />
      <Camp etiqueta="Hores anuals (h)" tipus="hores" valor={dades.hores} canvia={hores => canvia({ ...dades, hores })} />
      <p role="status" aria-atomic="true">
        {resultat ? `${titol}: ${format(resultat.watts)} W en total · ${format(resultat.kWh)} kWh/any` : `${titol}: revisa els camps marcats.`}
      </p>
    </fieldset>
  )
}

function Energia() {
  const [base, setBase] = useState(baseInicial)
  const [proposta, setProposta] = useState(propostaInicial)
  const abans = consum(base)
  const despres = consum(proposta)
  const canvi = estalvi(base, proposta)
  const maxim = Math.max(abans?.kWh ?? 0, despres?.kWh ?? 0) || 1
  return (
    <fieldset>
      <legend>Ampliació · Consum i estalvi anual</legend>
      <p>Compara un any de 365 dies a potència constant, inclosos els auxiliars. Energia (kWh) = equips × watts per equip × hores / 1.000.</p>
      <div className="t16-escenaris">
        <Escenari titol="Base" dades={base} canvia={setBase} />
        <Escenari titol="Proposta" dades={proposta} canvia={setProposta} />
      </div>
      <div className="t16-resultat" role="status" aria-atomic="true">
        {canvi && abans && despres ? (
          <>
            <svg viewBox="0 0 280 82" aria-hidden="true">
              <text x="0" y="25" fill="currentColor">Base</text>
              <text x="0" y="65" fill="currentColor">Proposta</text>
              <rect x="80" y="9" width={198 * abans.kWh / maxim} height="20" fill="#163a39" />
              <rect x="80" y="49" width={198 * despres.kWh / maxim} height="20" fill="#996311" />
            </svg>
            <div>
              <strong>Estalvi: {format(canvi.kWh)} kWh/any</strong>
              <p>{canvi.percentatge === null ? 'Percentatge indefinit: el consum base és zero.' : `${format(canvi.percentatge)} % respecte de la base.`}</p>
              {canvi.kWh < 0 && <p>El signe negatiu indica que augmenta el consum.</p>}
            </div>
          </>
        ) : <p>Calen dos escenaris vàlids per comparar els consums.</p>}
      </div>
      <p>Estalvi = consum base − consum proposat. Percentatge = estalvi × 100 / consum base, si és positiu el consum base. Comprova també que es manté el servei lumínic.</p>
      <button type="button" onClick={() => { setBase(baseInicial); setProposta(propostaInicial) }}>Restableix els consums</button>
    </fieldset>
  )
}

export default function Workshop() {
  return (
    <section className="t16-taller" aria-label="Taller de luminotècnia">
      <Sala />
      <Energia />
      <small>Simulació didàctica. Els límits d’entrada són del taller, no reglamentaris. Els resultats es mostren arrodonits.</small>
    </section>
  )
}
