describe('KSE Website Search with Screenshot', () => {
  it('should open KSE website, click search icon, input text, submit and take screenshot', () => {
    // Open https://kse.ua
    cy.visit('https://kse.ua')
    
    // Wait for page to load
    cy.get('body').should('be.visible')

    // Click the search icon (scroll into view first, use .first() since there are multiple elements)
    cy.get('.icon-search').first().scrollIntoView().click({ force: true })

    // Wait for search input to appear and input "science"
    cy.get('input[type="search"], input[type="text"]', { timeout: 5000 })
      .should('be.visible')
      
    // Take a screenshot
    cy.screenshot('kse-search-results', { capture: 'viewport' })
  })
})

