import { create } from "zustand"
import { isPrime } from "../service/verifIsPrime"

export const usePrimeStore = create((set, get) => ({
  // Cache pour éviter les recalculs
  cache: {},

  // Nombre actuel stocké (venant de l'API ou du formulaire)
  currentNumber: null,

  // Résultat de la vérification (si le nombre est premier)
  isPrimeResult: null,

  // Mode d'affichage
  mode: "normal",
  setMode: (m) => set({ mode: m }),

  // Stocker le nombre reçu
  setCurrentNumber: (number) => {
    set({ currentNumber: number })
    // Vérifier immédiatement si c'est premier
    get().checkPrime(number)
  },

  // Vérifier si un nombre est premier (avec cache)
  checkPrime: (n) => {
    if (n === null || n === undefined) {
      set({ isPrimeResult: null })
      return null
    }

    const cache = get().cache

    if (cache[n] !== undefined) {
      const result = cache[n]
      set({ isPrimeResult: result })
      return result // 🔥 renvoie directement si déjà calculé
    }

    const result = isPrime(n)
    set({ 
      cache: { ...cache, [n]: result },
      isPrimeResult: result
    })
    return result
  },

  // Réinitialiser
  reset: () => {
    set({ 
      currentNumber: null,
      isPrimeResult: null
    })
  }
}))
