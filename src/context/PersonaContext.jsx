import { createContext, useContext, useState } from 'react'

const PersonaContext = createContext(null)

export function PersonaProvider({ children }) {
  const [persona, setPersona] = useState(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('reclaim-persona')
      if (['organiser', 'charity', 'recycling', 'volunteer'].includes(stored)) return stored
    }
    return 'volunteer'
  })

  const setPersonaAndStore = (value) => {
    setPersona(value)
    if (typeof window !== 'undefined') localStorage.setItem('reclaim-persona', value)
  }

  return (
    <PersonaContext.Provider value={{ persona, setPersona: setPersonaAndStore }}>
      {children}
    </PersonaContext.Provider>
  )
}

export function usePersona() {
  const ctx = useContext(PersonaContext)
  if (!ctx) return { persona: 'volunteer', setPersona: () => {} }
  return ctx
}
