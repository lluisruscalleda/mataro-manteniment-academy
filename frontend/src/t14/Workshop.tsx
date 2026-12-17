import { useId, useState } from "react";
import { calculate, format, initialValues, isActive, labs } from "./electricity";
import type { Field, LabId, Plot, Reading } from "./electricity";
import "./workshop.css";

const ids = Object.keys(labs) as LabId[];
const display = ([, value, unit]: Reading) => `${format(value)} ${unit}`;

function Resistor({ x, y, label, active = false }: {
  x: number; y: number; label: string; active?: boolean;
}) {
  return <g transform={`translate(${x} ${y})`}>
    <rect x="-26" y="-11" width="52" height="22" fill={active ? "#ffd675" : "#e3f4f6"} />
    <text className="t14-part" y="5">{label}</text>
  </g>;
}

function Diagram({ plot, values, readings }: { plot: Plot; values: number[]; readings: Reading[] }) {
  const first = display(readings[0]);
  if (plot.kind === "curve") {
    const input = values[plot.x === "t (min)" ? 1 : 0];
    const zero = readings[0][1] === 0;
    return <>
      <path d="M38 18V126H302" />
      <path className="t14-trace" d={zero ? "M38 126H270" : plot.square ? "M38 126Q154 126 270 36" : "M38 126L270 36"} />
      <circle cx={input ? 270 : 38} cy={zero ? 126 : 36} r="5" fill="#ffd675" />
      <text x="40" y="14">{plot.y}</text>
      <text x="195" y="20">{first}</text>
      <text x="24" y="141">0</text>
      <text x="210" y="149">{plot.x} : {format(input)}</text>
    </>;
  }
  if (plot.kind === "ac") {
    const x = 70 + 114 * plot.factor;
    const y = 136 - 114 * Math.sqrt(1 - plot.factor ** 2);
    return <>
      <path strokeDasharray="4 3" d={`M70 136H${x}V${y}`} />
      <path className="t14-trace" d={`M70 136L${x} ${y}`} />
      <text x="127" y="153">P (W)</text>
      <text x={x + 38} y={(136 + y) / 2}>|Q| (var)</text>
      <text x="156" y="15">S : {display(readings[1])}</text>
    </>;
  }
  if (plot.kind === "conversion") {
    return <>
      <text x="160" y="32">{display(readings[1])}</text>
      <path className="t14-trace" d="M160 47V98M148 86L160 98L172 86" />
      <text x="160" y="128">{first}</text>
    </>;
  }
  const meter = plot.kind === "meter";
  if (meter && values[0] === 2) {
    return <>
      <path d="M80 64H240" />
      <Resistor x={160} y={64} label={values[1] ? "R₂" : "R₁"} active />
      <text x="160" y="112">Sense font · {first}</text>
    </>;
  }
  const branches = plot.kind === "parallel" || plot.kind === "mixed";
  const mixed = plot.kind === "mixed";
  return <>
    <text x="160" y="19">Font: {format(values[meter ? 2 : 0])} V</text>
    <path d="M30 71V36H290V116H30V88M17 71H43M23 88H37" />
    {branches ? <>
      <path d="M124 36V80H252V36" />
      <circle cx="124" cy="36" r="3" /><circle cx="252" cy="36" r="3" />
      {mixed && <Resistor x={77} y={36} label="R₁" />}
      <Resistor x={188} y={36} label={mixed ? "R₂" : "R₁"} />
      <Resistor x={188} y={80} label={mixed ? "R₃" : "R₂"} />
    </> : <>
      <Resistor x={100} y={36} label="R₁" active={meter && !values[1]} />
      <Resistor x={220} y={36} label="R₂" active={meter && !!values[1]} />
      {meter && (values[0] === 0
        ? <g transform={`translate(${values[1] ? 220 : 100} 0)`}>
            <path d="M-42 36V80H42V36" /><circle cy="80" r="14" fill="#ffd675" />
            <text className="t14-part" y="85">V</text>
          </g>
        : <><circle cx="160" cy="116" r="14" fill="#ffd675" />
            <text className="t14-part" x="160" y="121">A</text></>)}
    </>}
    <text x="160" y="149">{meter ? first : `Equivalent: ${first}`}</text>
  </>;
}

function Experiment({ id }: { id: LabId }) {
  const [inputs, setInputs] = useState(() => initialValues(id));
  const prefix = useId();
  const lab = labs[id];
  const result = calculate(id, inputs);
  function change(index: number, value: string) {
    setInputs(previous => previous.map((old, i) => i === index ? value : old));
  }
  return <>
    <p>{lab.challenge}</p>
    <div className="t14-bench">
      <fieldset>
        <legend>Paràmetres del model</legend>
        {lab.fields.map((field: Field, index) => {
          if (!isActive(id, inputs, index)) return null;
          const key = `${prefix}-${index}`;
          return <div key={field.label}>
            <label htmlFor={key}>{field.label}</label>
            {field.choices
              ? <select id={key} value={inputs[index]} onChange={event => change(index, event.target.value)}>
                  {field.choices.map((name, value) => <option key={name} value={value}>{name}</option>)}
                </select>
              : <>
                  <input id={key} type="text" inputMode="decimal" maxLength={18}
                    aria-invalid={result.invalid === index} aria-describedby={`${key}-limits`}
                    value={inputs[index]} onChange={event => change(index, event.target.value)} />
                  <small id={`${key}-limits`}>De {format(field.min)} a {format(field.max)}</small>
                </>}
          </div>;
        })}
        <button type="button" onClick={() => setInputs(initialValues(id))}>Restableix els valors</button>
      </fieldset>
      <div className="t14-instrument">
        {"readings" in result ? <>
          <svg viewBox="0 0 320 160" role="img" aria-label={`${lab.title}. ${result.formula}. ${display(result.readings[0])}`}>
            <Diagram plot={result.plot} values={result.values} readings={result.readings} />
          </svg>
          <p>{result.formula}</p>
          <dl role="status" aria-atomic="true">
            {result.readings.map(reading => <div key={reading[0]}>
              <dt>{reading[0]}</dt><dd>{display(reading)}</dd>
            </div>)}
          </dl>
          <small>Fins a set xifres significatives. Els càlculs conserven la precisió intermèdia.</small>
        </> : <p role="alert">Revisa «{lab.fields[result.invalid].label}». Escriu un nombre dins dels límits, amb coma o punt decimal i sense separadors de milers.</p>}
      </div>
    </div>
  </>;
}

export default function Workshop() {
  const [id, setId] = useState<LabId>("ohm");
  const label = useId();
  return <section className="t14-workshop" aria-labelledby={label}>
    <h2 id={label}>Taller virtual d’electricitat</h2>
    <p>Només simulació. Treballa amb les dades de la pantalla, sense material ni connexions reals.</p>
    <label>Laboratori
      <select value={id} onChange={event => setId(event.target.value as LabId)}>
        {ids.map(key => <option key={key} value={key}>{labs[key].title}</option>)}
      </select>
    </label>
    <Experiment key={id} id={id} />
  </section>;
}
