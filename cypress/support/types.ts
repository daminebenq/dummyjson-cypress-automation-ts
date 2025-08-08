// cypress/support/types.ts
// Shared type definitions for API tests

export type Product = {
  id: number
  title: string
  price?: number
  category?: string
  [key: string]: any
}
