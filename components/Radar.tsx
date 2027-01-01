import type { Flavour } from '@/lib/types';

export const FLAVOUR_LABELS: [Flavour, string][] = [
  ['sweetness', 'Dulce'], ['acidity', 'Ácido'], ['bitterness', 'Amargo'],
  ['umami', 'Umami'], ['saltiness', 'Salado'], ['body', 'Cuerpo'],
];

const CENTER = 150;
const RADIUS = 100;

// Point of axis i at a distance from 0 to 10
function point(i: number, value: number): [number, number] {
  const angle = (Math.PI * 2 * i) / FLAVOUR_LABELS.length - Math.PI / 2;
  const distance = (value / 10) * RADIUS;
  // Rounded so the server and the browser write the same number
  return [+(CENTER + Math.cos(angle) * distance).toFixed(1), +(CENTER + Math.sin(angle) * distance).toFixed(1)];
}
const polygon = (values: number[]) => values.map((value, i) => point(i, value).join(',')).join(' ');

export default function Radar({ flavour }: { flavour: Record<Flavour, number> }) {
  const description = FLAVOUR_LABELS.map(([key, label]) => `${label} ${flavour[key]}`).join(', ');
  return (
    <svg className="radar" viewBox="0 0 300 300" role="img" aria-label={`Sabor de 0 a 10: ${description}`}>
      {[2.5, 5, 7.5, 10].map((level) => (
        <polygon key={level} className="grid" points={polygon(FLAVOUR_LABELS.map(() => level))} />
      ))}
      <polygon className="shape" points={polygon(FLAVOUR_LABELS.map(([key]) => flavour[key]))} />
      {FLAVOUR_LABELS.map(([key, label], i) => {
        const [x, y] = point(i, 12.6);
        return (
          <text key={key} x={x} y={y} textAnchor="middle">
            {label}
            <tspan className="value" x={x} dy="17">{flavour[key].toLocaleString('es-AR')}</tspan>
          </text>
        );
      })}
    </svg>
  );
}
