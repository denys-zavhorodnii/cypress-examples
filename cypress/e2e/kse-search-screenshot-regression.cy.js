describe('KSE Website Search with Screenshot and Regression', () => {
  it('should open KSE website, click search icon, input text and compare screenshot', () => {
    cy.visit('https://kse.ua')
    
    cy.get('body').should('be.visible')

    cy.get('.icon-search').first().scrollIntoView().click({ force: true })

    cy.get('input[type="search"], input[type="text"]', { timeout: 5000 })
      .should('be.visible')
      
    cy.compareSnapshot('kse-search-input', {
      errorThreshold: 0.2,
      capture: 'viewport'
    })
  })
})

