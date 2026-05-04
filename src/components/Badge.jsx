// Badge.jsx  –  small coloured label shown on product cards (e.g. "Best Seller")

// each badge type has its own Tailwind colour classes
const BADGE_STYLES = {
  'Best Seller': 'bg-yellow-100 text-yellow-800',
  'Deal':        'bg-green-100  text-green-800',
  'Top Rated':   'bg-purple-100 text-purple-800',
  'New':         'bg-blue-100   text-blue-800',
}

function Badge({ label }) {
  const classes = BADGE_STYLES[label] || 'bg-gray-100 text-gray-700'

  return (
    <span className={`${classes} text-xs font-semibold px-2 py-0.5 rounded`}>
      {label}
    </span>
  )
}

export default Badge
