import { useState, useMemo } from "react"
import { usePrimeStore } from "../stores/usePrimeStore"
import { usePrimeAlea } from "../hooks/usePrimeAlea"
import { z } from "zod"
import Prime from "../components/Prime"
import { numberSchema } from "../schemas/numberSchema"

export default function PrimesPage() {
  const { data, isLoading, isError, error, refetch } = usePrimeAlea()
  const { 
    currentNumber, 
    isPrimeResult, 
    setCurrentNumber, 
    checkPrime,
    mode,
    setMode 
  } = usePrimeStore()

  const [inputValue, setInputValue] = useState("")
  const [inputError, setInputError] = useState("")

  // Utiliser useMemo pour optimiser la vérification du nombre de l'API
  const apiNumberResult = useMemo(() => {
    if (data?.number) {
      return checkPrime(data.number)
    }
    return null
  }, [data?.number, checkPrime])

  // Gérer le clic sur "Générer un nombre"
  const handleGenerate = () => {
    refetch()
  }

  // Gérer la soumission du formulaire
  const handleSubmit = (e) => {
    e.preventDefault()
    setInputError("")

    try {
      // Valider avec Zod
      const parsed = numberSchema.parse({ number: Number(inputValue) })
      setCurrentNumber(parsed.number)
      setInputValue("")
    } catch (err) {
      if (err instanceof z.ZodError) {
        setInputError("Le nombre doit être entre 1 et 50")
      } else {
        setInputError("Erreur de validation")
      }
    }
  }

  return (
    <div className="w-full space-y-8 p-4 sm:p-6 lg:p-8">
      {/* En-tête */}
      <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-200">
        <h1 className="text-4xl font-bold text-gray-900 mb-4 text-center">
          Générateur de Nombres Premiers
        </h1>
        
        {/* Toggle mode */}
        <div className="flex justify-center gap-4 mb-6">
          <button
            onClick={() => setMode("normal")}
            className={`px-4 py-2 rounded-lg transition-colors ${
              mode === "normal"
                ? "bg-gray-900 text-white"
                : "bg-white text-gray-700 hover:bg-gray-100 border border-gray-300"
            }`}
          >
            Mode Normal
          </button>
          <button
            onClick={() => setMode("compact")}
            className={`px-4 py-2 rounded-lg transition-colors ${
              mode === "compact"
                ? "bg-gray-900 text-white"
                : "bg-white text-gray-700 hover:bg-gray-100 border border-gray-300"
            }`}
          >
            Mode Compact
          </button>
        </div>
      </div>

      {/* Section API */}
      <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-200">
        <h2 className="text-2xl font-semibold text-gray-900 mb-6 text-center">
          Nombre généré aléatoirement
        </h2>

        {isLoading && (
          <div className="text-center py-8">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900"></div>
            <p className="text-gray-600 mt-4">Chargement...</p>
          </div>
        )}

        {isError && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4 text-center">
            <p className="text-red-600">
              Erreur : {error?.message || "Une erreur est survenue"}
            </p>
          </div>
        )}

        {data && (
          <div className="space-y-4">
            <div className="flex justify-center">
              <Prime 
                number={data.number} 
                isPrime={apiNumberResult}
                mode={mode}
              />
            </div>
            <button
              onClick={handleGenerate}
              className="w-full bg-gray-900 hover:bg-gray-800 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
            >
              Générer un autre nombre
            </button>
          </div>
        )}

        {!data && !isLoading && (
          <button
            onClick={handleGenerate}
            className="w-full bg-gray-900 hover:bg-gray-800 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
          >
            Générer un nombre
          </button>
        )}
      </div>

      {/* Section Formulaire */}
      <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-200">
        <h2 className="text-2xl font-semibold text-gray-900 mb-6 text-center">
           Vérifier si un nombre Premier Manuellement
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="numberInput" className="block text-gray-700 mb-2 font-medium text-left">
              Entrez un nombre x , 1 ≤ x ≤ 50 :
            </label>
            <input
              id="numberInput"
              type="number"
              value={inputValue}
              onChange={(e) => {
                setInputValue(e.target.value)
                setInputError("")
              }}
              min="1"
              max="50"
              className="w-full px-4 py-3 rounded-lg bg-white border border-gray-300 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
              placeholder="Ex: 17"
            />
            {inputError && (
              <p className="text-red-600 mt-2 text-sm text-left">{inputError}</p>
            )}
          </div>

          <button
            type="submit"
            className="w-full bg-gray-900 hover:bg-gray-800 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
          >
            Vérifier
          </button>
        </form>

        {currentNumber !== null && (
          <div className="mt-6 flex justify-center">
            <Prime 
              number={currentNumber} 
              isPrime={isPrimeResult}
              mode={mode}
            />
          </div>
        )}
      </div>
    </div>
  )
}

