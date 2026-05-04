// Stars.jsx  –  renders a 1-5 star rating using filled/empty star characters

function Stars({ rating, size = 'text-sm' }) {
  return (
    <span className="inline-flex gap-px items-center">
      {[1, 2, 3, 4, 5].map(i => (
        <span
          key={i}
          className={`${size} ${i <= Math.round(rating) ? 'text-yellow-400' : 'text-gray-300'}`}
        >
          ★
        </span>
      ))}
    </span>
  )
}

export default Stars
