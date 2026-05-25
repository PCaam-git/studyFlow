import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterEach } from 'vitest'

// Despues de cada prueba limpia cualquier componente que haya podido renderizarse en el dom simulado
afterEach(() => {
  cleanup()
})