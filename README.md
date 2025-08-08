# Product API Cypress Test Suite

Comprehensive API test suite for the [DummyJSON Products API](https://dummyjson.com/products) with TypeScript, tag-based filtering, parallel execution, and dashboard recording.

## Features & Structure

- **28 tests across 5 files** with TypeScript support and tag-based filtering
- **Dashboard recording** with clean, colorized output and noise filtering
- **Parallel execution** support for CI/CD integration

```
cypress/e2e/api/
├── products-core.cy.ts        # @core, @smoke, @performance, @validation
├── products-crud.cy.ts        # @crud
├── products-search.cy.ts      # @search
├── products-categories.cy.ts  # @categories
└── products-pagination.cy.ts  # @pagination
cypress/support/
├── e2e.ts                     # Global configuration
└── types.ts                   # TypeScript definitions
```

## Installation & Usage

```bash
npm install                     # Install dependencies
npm test                        # Run all tests with dashboard recording
npm run cy:open                 # Open Cypress GUI
```

### Tag-Based Execution

| Command | Description |
| ------- | ----------- |
| `npm test -- --tags "@smoke"` | Quick smoke tests |
| `npm test -- --tags "@crud"` | CRUD operations |
| `npm test -- --tags "@core,@validation"` | Multiple tags |
| `PARALLEL=1 npm test -- --tags "@search"` | Parallel execution |
| `npm test -- --no-record` | Disable dashboard |

## API Coverage

Tests all DummyJSON Products endpoints: GET, POST, PUT, PATCH, DELETE for products, search, categories, and pagination with comprehensive validation.

**Dashboard:** [cloud.cypress.io/projects/c16t7v](https://cloud.cypress.io/projects/c16t7v)
