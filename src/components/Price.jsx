import { site } from '../data/site.js'

export default function Price({ value, className = '' }) {
  if (value == null) return <span className={`price price--tbc ${className}`}>Price TBC</span>
  return <span className={`price ${className}`}>{site.currency}{Number(value).toFixed(2).replace(/\.00$/, '')}</span>
}
