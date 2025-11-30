describe('KSE Website Search', () => {
  it('should open KSE website, click search icon, input text and submit', () => {
    // Open https://kse.ua
    cy.visit('https://kse.ua')
    
    // Wait for page to load
    cy.get('body').should('be.visible')

    // Click the search icon (scroll into view first, use .first() since there are multiple elements)
    cy.get('.icon-search').first().scrollIntoView().click({ force: true })

    // Wait for search input to appear and input "hello"
    cy.get('input[type="search"], input[type="text"]', { timeout: 5000 })
      .should('be.visible')
      .type('science')
      .closest('form')
      .submit()
    
    cy.get('.content-block').should('be.visible')
    cy.get('.content-block > .block-title').should('have.length.at.least', 3)
  })
})

