// cypress/e2e/api/products-core.cy.ts
// Core Products API - Basic GET operations
// Docs: https://dummyjson.com/docs/products

import { Product } from '../../support/types'

describe('Products API - Core Operations', { tags: ['@smoke', '@core', '@api'] }, () => {
  it('GET /products returns paginated list with default limit (30)', { tags: ['@smoke', '@pagination'] }, () => {
    cy.request('/products').then(({ status, body }) => {
      expect(status).to.eq(200)
      expect(body).to.have.keys('products', 'total', 'skip', 'limit')
      expect(body.limit).to.eq(30)
      expect(body.skip).to.eq(0)
      expect(body.products).to.be.an('array').and.have.length(30)
      ;(body.products as Product[]).forEach(p => {
        expect(p).to.have.property('id').and.to.be.a('number')
        expect(p).to.have.property('title').and.to.be.a('string')
      })
    })
  })

  it('GET /products/:id returns a single product with matching id', { tags: ['@smoke', '@single'] }, () => {
    const id = 1
    cy.request(`/products/${id}`).then(({ status, body }) => {
      expect(status).to.eq(200)
      expect(body).to.have.property('id', id)
      expect(body).to.have.property('title').and.to.be.a('string')
      expect(body).to.have.property('category').and.to.be.a('string')
    })
  })

  it('GET /products/:id with invalid id returns 404', { tags: ['@error', '@validation'] }, () => {
    cy.request({
      method: 'GET',
      url: '/products/99999',
      failOnStatusCode: false
    }).then(({ status, body }) => {
      expect(status).to.eq(404)
      expect(body).to.have.property('message')
    })
  })

  it('Data validation: Product structure consistency', { tags: ['@validation', '@schema'] }, () => {
    cy.request('/products').then(({ body }) => {
      ;(body.products as Product[]).forEach(product => {
        // Required fields
        expect(product).to.have.property('id').and.to.be.a('number')
        expect(product).to.have.property('title').and.to.be.a('string')
        
        // Optional but common fields should have correct types when present
        if (product.price !== undefined) {
          expect(product.price).to.be.a('number')
        }
        if (product.category !== undefined) {
          expect(product.category).to.be.a('string')
        }
      })
    })
  })

  it('Performance: GET /products response time', { tags: ['@performance', '@smoke'] }, () => {
    const start = Date.now()
    cy.request('/products').then(() => {
      const duration = Date.now() - start
      expect(duration).to.be.lessThan(2000) // Should respond within 2 seconds
    })
  })
})
