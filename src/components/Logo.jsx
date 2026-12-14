/** Vector recreation of the Zufi's roundel, crisp at any size. */
export default function Logo({ size = 120, className = '', ring = false }) {
  return (
    <svg className={`logo ${className}`} width={size} height={size} viewBox="0 0 200 200" role="img" aria-label="Zufi's Café Lounge">
      <circle cx="100" cy="100" r="99" fill="var(--logo-cream)" stroke="#2a2018" strokeOpacity=".35" strokeWidth=".8" />
      {ring && <circle cx="100" cy="100" r="91" fill="none" stroke="#1a140f" strokeOpacity=".18" strokeWidth=".6" />}
      <text x="100" y="105" textAnchor="middle" fontFamily="'Playfair Display', Georgia, serif" fontWeight="900"
        fontSize="38" letterSpacing="5.5" fill="#14100c">ZUFI’S</text>
      <g fill="#14100c">
        <rect x="20" y="119.4" width="25" height="2.4" />
        <rect x="155" y="119.4" width="25" height="2.4" />
      </g>
      <text x="100" y="124.4" textAnchor="middle" fontFamily="Montserrat, Arial, sans-serif" fontWeight="600"
        fontSize="9.6" letterSpacing="2.6" fill="#14100c">CAFE LOUNGE</text>
    </svg>
  )
}
