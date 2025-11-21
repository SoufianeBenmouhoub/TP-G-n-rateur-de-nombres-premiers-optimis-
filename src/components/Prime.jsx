export default function Prime({ number, isPrime, mode = "normal" }) {
  if (number === null || number === undefined) {
    return null
  }

  if (mode === "compact") {
    return (
      <div className="bg-white rounded-lg p-4 border border-gray-200 shadow-sm">
        <div className="flex items-center justify-between">
          <span className="text-gray-900 text-lg font-semibold">{number}</span>
          <span
            className={`px-3 py-1 rounded-full text-sm font-semibold ${
              isPrime
                ? "bg-green-100 text-green-700 border border-green-300"
                : "bg-red-100 text-red-700 border border-red-300"
            }`}
          >
            {isPrime ? "Premier" : "Non premier"}
          </span>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-xl shadow-md p-6 border border-gray-200">
      <div className="text-center space-y-4">
        <div className="text-6xl font-bold text-gray-900 mb-4">{number}</div>
        
        <div
          className={`inline-block px-6 py-3 rounded-full text-lg font-semibold ${
            isPrime
              ? "bg-green-100 text-green-700 border-2 border-green-300"
              : "bg-red-100 text-red-700 border-2 border-red-300"
          }`}
        >
          {isPrime ? (
            <span className="flex items-center gap-2">
              <span>✓</span>
              <span>Nombre Premier</span>
            </span>
          ) : (
            <span className="flex items-center gap-2">
              <span>✗</span>
              <span>Non Premier</span>
            </span>
          )}
        </div>

        {isPrime && (
          <p className="text-gray-600 text-sm mt-4">
            Ce nombre est divisible uniquement par 1 et par lui-même.
          </p>
        )}
      </div>
    </div>
  )
}

