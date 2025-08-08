// cypress/e2e/api/products-crud.cy.ts
// Products API - CRUD operations (Create, Update, Delete)
// Docs: https://dummyjson.com/docs/products

describe('Products API - CRUD Operations', { tags: ['@crud', '@api', '@mutation'] }, () => {
  it('POST /products/add simulates creation and returns new id', { tags: ['@create', '@smoke'] }, () => {
    const payload = { title: `Cypress Test Product ${Date.now()}` }
    cy.request({
      method: 'POST',
      url: '/products/add',
      headers: { 'Content-Type': 'application/json' },
      body: payload,
    }).then(({ status, body }) => {
      expect(status).to.eq(201) // 201 Created is correct for resource creation
      expect(body).to.have.property('id').and.to.be.a('number')
      expect(body).to.have.property('title', payload.title)
    })
  })

  it('POST /products/add with complete product data', { tags: ['@create', '@comprehensive'] }, () => {
    const productData = {
      title: `Complete Test Product ${Date.now()}`,
      price: 99.99,
      description: 'Test product description',
      category: 'test-category',
      brand: 'Test Brand'
    }

    cy.request({
      method: 'POST',
      url: '/products/add',
      headers: { 'Content-Type': 'application/json' },
      body: productData,
    }).then(({ status, body }) => {
      expect(status).to.eq(201)
      expect(body).to.have.property('id').and.to.be.a('number')
      expect(body).to.have.property('title', productData.title)
      expect(body).to.have.property('price', productData.price)
      expect(body).to.have.property('description', productData.description)
    })
  })

  it('PUT /products/:id simulates full update and reflects changes', { tags: ['@update', '@smoke'] }, () => {
    const id = 1
    const newTitle = `Updated by Cypress ${Date.now()}`
    cy.request({
      method: 'PUT',
      url: `/products/${id}`,
      headers: { 'Content-Type': 'application/json' },
      body: { title: newTitle },
    }).then(({ status, body }) => {
      expect(status).to.eq(200)
      expect(body).to.have.property('id', id)
      expect(body).to.have.property('title', newTitle)
    })
  })

  it('PUT /products/:id with complete data update', { tags: ['@update', '@comprehensive'] }, () => {
    const id = 1
    const updateData = {
      title: `Fully Updated Product ${Date.now()}`,
      price: 199.99,
      description: 'Completely updated description',
      category: 'updated-category'
    }

    cy.request({
      method: 'PUT',
      url: `/products/${id}`,
      headers: { 'Content-Type': 'application/json' },
      body: updateData,
    }).then(({ status, body }) => {
      expect(status).to.eq(200)
      expect(body).to.have.property('id', id)
      expect(body).to.have.property('title', updateData.title)
      expect(body).to.have.property('price', updateData.price)
    })
  })

  it('PATCH /products/:id simulates partial update', { tags: ['@update', '@patch', '@smoke'] }, () => {
    const id = 1
    const patchTitle = `Patched by Cypress ${Date.now()}`
    cy.request({
      method: 'PATCH',
      url: `/products/${id}`,
      headers: { 'Content-Type': 'application/json' },
      body: { title: patchTitle },
    }).then(({ status, body }) => {
      expect(status).to.eq(200)
      expect(body).to.have.property('id', id)
      expect(body).to.have.property('title', patchTitle)
    })
  })

  it('PATCH /products/:id with single field update', { tags: ['@update', '@patch', '@comprehensive'] }, () => {
    const id = 1
    const updates = [
      { price: 299.99 },
      { title: `Single Field Update ${Date.now()}` },
      { description: 'Updated description only' }
    ]

    updates.forEach(update => {
      cy.request({
        method: 'PATCH',
        url: `/products/${id}`,
        headers: { 'Content-Type': 'application/json' },
        body: update,
      }).then(({ status, body }) => {
        expect(status).to.eq(200)
        expect(body).to.have.property('id', id)
        
        // Verify the updated field
        Object.keys(update).forEach(key => {
          expect(body).to.have.property(key, update[key as keyof typeof update])
        })
      })
    })
  })

  it('DELETE /products/:id simulates deletion with isDeleted flag', { tags: ['@delete', '@smoke'] }, () => {
    const id = 1
    cy.request({
      method: 'DELETE',
      url: `/products/${id}`,
    }).then(({ status, body }) => {
      expect(status).to.eq(200)
      expect(body).to.have.property('id', id)
      expect(body).to.have.property('isDeleted', true)
      expect(body).to.have.property('deletedOn')
    })
  })

  it('Error handling: Invalid product operations', { tags: ['@error', '@validation'] }, () => {
    // Test invalid product ID for update
    cy.request({
      method: 'PUT',
      url: '/products/99999',
      headers: { 'Content-Type': 'application/json' },
      body: { title: 'Should not work' },
      failOnStatusCode: false
    }).then(({ status }) => {
      expect(status).to.eq(404)
    })

    // Test invalid product ID for delete
    cy.request({
      method: 'DELETE',
      url: '/products/99999',
      failOnStatusCode: false
    }).then(({ status }) => {
      expect(status).to.eq(404)
    })
  })
})
