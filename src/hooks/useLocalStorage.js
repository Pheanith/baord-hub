import { useEffect, useState } from 'react'
import { storageService } from '../services/storageService'

export const useLocalStorage = (key, initialValue) => {
  const [storedValue, setStoredValue] = useState(() => {
    const existing = storageService.load(key, null)
    return existing !== null ? existing : initialValue
  })

  useEffect(() => {
    storageService.save(key, storedValue)
  }, [key, storedValue])

  return [storedValue, setStoredValue]
}
