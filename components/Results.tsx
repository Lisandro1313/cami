import type { Analysis } from '@/lib/analyze';
import type { Severity } from '@/lib/reactions';
import Radar from './Radar';

const SEVERITY: Record<Severity, string> = { low: 'Leve', medium: 'Media', high: 'Alta', critical: 'Crítica' };
const AROMAS: Record<string, string> = {
  citrus: 'cítrico', herbal: 'herbal', floral: 'floral', fruity: 'frutal', woody: 'madera', spicy: 'especiado',
  sweet: 'dulce', earthy: 'terroso', roasted: 'tostado', caramel: 'caramelo', vanilla: 'vainilla', nutty: 'frutos secos',
  fresh: 'fresco', tropical: 'tropical',
};
const money = (value: number) =>
  value.toLocaleString('es-AR', { style: 'currency', currency: 'ARS', maximumFractionDigits: 0 });

export default function Results({ analysis, comment }: { analysis: Analysis; comment: string | null }) {
  const { score, conflicts, cost } = analysis;
  return (
    <section className="results" aria-labelledby="result-title">
      <div className="verdict">
        {score !== null && <p className="score">{score.toLocaleString('es-AR')}<small>/10</small></p>}
        <div>
          <h2 id="result-title">{analysis.verdict}</h2>
          {analysis.aromas.length > 0 && (
            <p>Aromas: {analysis.aromas.map((aroma) => AROMAS[aroma] ?? aroma).join(', ')}.</p>
          )}
          {analysis.alcohol > 0 && (
            <p>Alcohol: {analysis.alcohol.toLocaleString('es-AR')} %, sin contar el hielo.</p>
          )}
          {analysis.calories !== null && <p>Calorías: {analysis.calories.toLocaleString('es-AR')} kcal en total.</p>}
        </div>
      </div>

      {analysis.unknown.length > 0 && (
        <p className="note">Sin datos de sabor, no se tuvieron en cuenta: {analysis.unknown.join(', ')}.</p>
      )}
      {comment && <blockquote>{comment}<footer>Comentario de un modelo de lenguaje local</footer></blockquote>}

      {conflicts.length > 0 && (
        <div>
          <h3>Conflictos</h3>
          {conflicts.map((conflict) => (
            <article key={conflict.name} className={`conflict ${conflict.severity}`}>
              <h4>{conflict.between.join(' + ')} <span>{SEVERITY[conflict.severity]}</span></h4>
              <p>{conflict.explanation}</p>
              {conflict.solution && <p><strong>Solución:</strong> {conflict.solution}</p>}
            </article>
          ))}
        </div>
      )}

      {analysis.suggestions.length > 0 && (
        <div>
          <h3>Para mejorar</h3>
          <ul>{analysis.suggestions.map((suggestion) => <li key={suggestion}>{suggestion}</li>)}</ul>
        </div>
      )}

      {score !== null && <div><h3>Sabor</h3><Radar flavour={analysis.flavour} /></div>}

      {analysis.techniques.length > 0 && (
        <div>
          <h3>Qué aporta la técnica</h3>
          {analysis.techniques.map((technique) => (
            <p key={technique.name}><strong>{technique.name}:</strong> {technique.texture}. {technique.aroma}.</p>
          ))}
        </div>
      )}

      {cost && (
        <div>
          <h3>Costo</h3>
          <p>{money(cost.total)} de ingredientes. Precio de venta orientativo: {money(cost.price)} (cuatro veces el costo).</p>
          {cost.missing > 0 && <p className="soft">Faltan los costos de {cost.missing} ingrediente(s).</p>}
        </div>
      )}
    </section>
  );
}
