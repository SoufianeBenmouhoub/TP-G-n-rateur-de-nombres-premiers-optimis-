import { useQuery } from "@tanstack/react-query"
import { fetchNumberAlea } from "../api/fetchApi"

export function usePrimeAlea() {
  return useQuery({
    queryKey: ["primeNumber"],
    queryFn: fetchNumberAlea,
    staleTime: 0, // Toujours considérer comme stale pour permettre le refetch
  })
}

