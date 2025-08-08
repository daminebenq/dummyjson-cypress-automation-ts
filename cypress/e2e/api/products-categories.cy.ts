// cypress/e2e/api/products-categories.cy.ts
// Products API - Categories functionality
// Docs: https://dummyjson.com/docs/products

import { Product } from '../../support/types'

describe('Products API - Categories', { tags: ['@categories', '@api', '@classification'] }, () => {
  it('GET categories list (objects) & category-list (strings)', { tags: ['@smoke', '@list'] }, () => {
    cy.request('/products/categories').then(({ status, body }) => {
      expect(status).to.eq(200)
      expect(body).to.be.an('array').and.to.have.length.greaterThan(0)
      const cat = body[0]
      expect(cat).to.have.all.keys('slug', 'name', 'url')
    })

    cy.request('/products/category-list').then(({ status, body }) => {
      expect(status).to.eq(200)
      expect(body).to.be.an('array').and.to.include('smartphones')
    })
  })

  it('GET products by category returns only that category', () => {
    const slug = 'smartphones'
    cy.request(`/products/category/${slug}`).then(({ status, body }) => {
      expect(status).to.eq(200)
      expect(body.products).to.be.an('array')
      ;(body.products as Product[]).forEach(p => {
        expect(p.category).to.eq(slug)
      })
    })
  })

  it('GET /products/categories returns category objects with required fields', () => {
    cy.request('/products/categories').then(({ status, body }) => {
      expect(status).to.eq(200)
      expect(body).to.be.an('array').and.to.have.length.greaterThan(0)
      
      body.forEach((category: any) => {
        expect(category).to.have.all.keys('slug', 'name', 'url')
        expect(category.slug).to.be.a('string')
        expect(category.name).to.be.a('string')
        expect(category.url).to.be.a('string')
      })
    })
  })

  it('GET /products/category-list returns array of category strings', () => {
    cy.request('/products/category-list').then(({ status, body }) => {
      expect(status).to.eq(200)
      expect(body).to.be.an('array').and.to.have.length.greaterThan(0)
      
      body.forEach((category: any) => {
        expect(category).to.be.a('string')
      })
      
      // Check for some expected categories
      expect(body).to.include('smartphones')
      expect(body).to.include('laptops')
    })
  })

  it('GET /products/category/:slug with different categories', () => {
    const categories = ['smartphones', 'laptops', 'beauty']
    
    categories.forEach(category => {
      cy.request(`/products/category/${category}`).then(({ status, body }) => {
        expect(status).to.eq(200)
        expect(body).to.have.property('products')
        expect(body.products).to.be.an('array')
        
        if (body.products.length > 0) {
          ;(body.products as Product[]).forEach(p => {
            expect(p.category).to.eq(category)
          })
        }
      })
    })
  })

  it('GET /products/category/:slug with invalid category returns empty results', () => {
    cy.request('/products/category/invalid-category').then(({ status, body }) => {
      expect(status).to.eq(200)
      expect(body.products).to.be.an('array').and.have.length(0)
      expect(body.total).to.eq(0)
    })
  })
})
