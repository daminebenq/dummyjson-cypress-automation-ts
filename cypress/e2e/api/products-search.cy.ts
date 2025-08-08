// cypress/e2e/api/products-search.cy.ts
// Products API - Search functionality
// Docs: https://dummyjson.com/docs/products

import { Product } from '../../support/types'

describe('Products API - Search', { tags: ['@search', '@api', '@query'] }, () => {
  it('GET /products/search returns results for a query', { tags: ['@smoke', '@basic'] }, () => {
    cy.request('/products/search?q=phone').then(({ status, body }) => {
      expect(status).to.eq(200)
      expect(body).to.have.keys('products', 'total', 'skip', 'limit')
      expect(body.total).to.be.greaterThan(0)
      expect(body.products).to.be.an('array').and.to.have.length.greaterThan(0)
    })
  })

  it('GET /products/search with different queries', { tags: ['@comprehensive', '@multiple'] }, () => {
    const searchQueries = ['phone', 'laptop', 'watch']
    
    searchQueries.forEach(query => {
      cy.request(`/products/search?q=${query}`).then(({ status, body }) => {
        expect(status).to.eq(200)
        expect(body).to.have.property('products')
        expect(body).to.have.property('total')
        if (body.total > 0) {
          expect(body.products).to.be.an('array').and.have.length.greaterThan(0)
        }
      })
    })
  })

  it('GET /products/search with limit and select', { tags: ['@pagination', '@filtering'] }, () => {
    cy.request('/products/search?q=phone&limit=5&select=id,title,price').then(({ status, body }) => {
      expect(status).to.eq(200)
      expect(body.limit).to.eq(5)
      if (body.products.length > 0) {
        ;(body.products as Product[]).forEach(p => {
          expect(p).to.have.property('id')
          expect(p).to.have.property('title')
          expect(p).to.have.property('price')
        })
      }
    })
  })
})
