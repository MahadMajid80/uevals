import { Piece } from "./Icons";

/** Illustrative figures only: eight lots apportioned on a market value basis, aggregate 10,000. */
const LOTS = [
  { lot: 1, ue: 1180 },
  { lot: 2, ue: 1240 },
  { lot: 3, ue: 1240 },
  { lot: 4, ue: 1310 },
  { lot: 5, ue: 1310 },
  { lot: 6, ue: 1385 },
  { lot: 7, ue: 1385 },
  { lot: 8, ue: 950 },
];
const AGGREGATE = LOTS.reduce((s, l) => s + l.ue, 0);
const MAX = Math.max(...LOTS.map((l) => l.ue));
const fmt = (n: number) => n.toLocaleString("en-AU");

export function ScheduleCard() {
  return (
    <figure className="schedule schedule--animate" aria-labelledby="schedule-caption">
      <div className="schedule__head">
        <span className="schedule__title" id="schedule-caption">
          Schedule of Unit Entitlement
        </span>
        <span className="schedule__note">Example only</span>
      </div>
      <table>
        <caption className="visually-hidden">Example schedule: eight lots with unit entitlements totalling {fmt(AGGREGATE)}</caption>
        <thead>
          <tr>
            <th scope="col">Lot</th>
            <th scope="col">Relative market value</th>
            <th scope="col">Unit entitlement</th>
          </tr>
        </thead>
        <tbody>
          {LOTS.map((l, i) => (
            <tr key={l.lot} style={{ ["--i" as string]: i }}>
              <td>{l.lot}</td>
              <td aria-hidden="true">
                <span className="schedule__bar">
                  <i style={{ width: `${Math.round((l.ue / MAX) * 100)}%` }} />
                </span>
              </td>
              <td>{fmt(l.ue)}</td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr style={{ ["--i" as string]: LOTS.length }}>
            <td colSpan={2}>Aggregate unit entitlement</td>
            <td>{fmt(AGGREGATE)}</td>
          </tr>
        </tfoot>
      </table>
      <div className="schedule__cert">
        <Piece className="schedule__piece" />
        <div>
          <strong>Valuer&rsquo;s Certificate</strong>
          <span>Signed by a Qualified Valuer under the Strata Schemes Development Act 2015</span>
        </div>
      </div>
    </figure>
  );
}
