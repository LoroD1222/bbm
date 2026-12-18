import {Check, X} from 'lucide-react'
import styles from './trip-coverage-lists.module.css'

export function TripCoverageLists({included, excluded}: Readonly<{
  included: readonly string[]
  excluded: readonly string[]
}>) {
  return <div className={styles.grid}>
    <article className={styles.included} data-reveal>
      <h3><Check aria-hidden="true" />Included in your trip</h3>
      <ul>{[...new Set(included)].map((item) => <li key={item}><Check aria-hidden="true" />{item}</li>)}</ul>
    </article>
    <article className={styles.excluded} data-reveal>
      <h3><X aria-hidden="true" />Not included in your trip</h3>
      <ul>{[...new Set(excluded)].map((item) => <li key={item}><X aria-hidden="true" />{item}</li>)}</ul>
    </article>
  </div>
}
