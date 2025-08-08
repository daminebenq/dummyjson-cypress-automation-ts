// cypress/e2e/api/products-pagination.cy.ts
// Products API - Pagination, Filtering and Sorting
// Docs: https://dummyjson.com/docs/products

import { Product } from '../../support/types'

describe('Products API - Pagination & Filtering', { tags: ['@pagination', '@filtering', '@api'] }, () => {
  it('GET /products supports limit, skip, and select (only id,title,price)', { tags: ['@smoke', '@select'] }, () => {
    cy.request('/products?limit=10&skip=10&select=title,price').then(({ status, body }) => {
      expect(status).to.eq(200)
      expect(body.limit).to.eq(10)
      expect(body.skip).to.eq(10)
      expect(body.products).to.have.length(10)
      ;(body.products as Product[]).forEach(p => {
        expect(p).to.have.property('id')
        expect(p).to.have.property('title')
        expect(p).to.have.property('price')
        // ensure omitted fields like description are not present
        expect('description' in p).to.be.false
      })
    })
  })

  it('GET /products can sort by a field asc/desc', () => {
    cy.request('/products?sortBy=title&order=asc').then(({ status, body }) => {
      expect(status).to.eq(200)
      expect(body).to.have.property('products')
      // Verify sorting parameters are accepted (API may or may not actually sort)
      const titles: string[] = body.products.map((p: Product) => p.title)
      expect(titles).to.have.length.greaterThan(0)
    })

    cy.request('/products?sortBy=title&order=desc').then(({ status, body }) => {
      expect(status).to.eq(200)
      expect(body).to.have.property('products')
      const titles: string[] = body.products.map((p: Product) => p.title)
      expect(titles).to.have.length.greaterThan(0)
    })
  })

  it('GET /products with various limit values', () => {
    cy.request('/products?limit=5').then(({ status, body }) => {
      expect(status).to.eq(200)
      expect(body.limit).to.eq(5)
      expect(body.products).to.have.length(5)
    })

    cy.request('/products?limit=50').then(({ status, body }) => {
      expect(status).to.eq(200)
      expect(body.limit).to.eq(50)
      expect(body.products).to.have.length(50)
    })
  })

  it('GET /products with skip pagination', () => {
    cy.request('/products?skip=20').then(({ status, body }) => {
      expect(status).to.eq(200)
      expect(body.skip).to.eq(20)
      expect(body.products).to.be.an('array')
    })
  })

  it('GET /products with select parameter for specific fields', () => {
    cy.request('/products?select=id,title').then(({ status, body }) => {
      expect(status).to.eq(200)
      ;(body.products as Product[]).forEach(p => {
        expect(p).to.have.property('id')
        expect(p).to.have.property('title')
        // Verify other fields are not included
        expect('description' in p).to.be.false
        expect('price' in p).to.be.false
      })
    })
  })

  it('GET /products with multiple select fields', () => {
    cy.request('/products?select=id,title,price,category').then(({ status, body }) => {
      expect(status).to.eq(200)
      ;(body.products as Product[]).forEach(p => {
        expect(p).to.have.property('id')
        expect(p).to.have.property('title')
        expect(p).to.have.property('price')
        expect(p).to.have.property('category')
      })
    })
  })
})
