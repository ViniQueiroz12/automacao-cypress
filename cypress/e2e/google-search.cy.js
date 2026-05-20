describe('Fluxo de Pesquisa Google', () => {
  beforeEach(() => {
    cy.visit('https://www.google.com')
  })

  it('CT01 - Pesquisa com termo válido', () => {
    cy.get('textarea[name="q"]')
      .type('Tecnologia')

    cy.get('textarea[name="q"]')
      .type('{enter}')

    cy.url().should('include', '/search')
  })

  it('CT02 - Pesquisa utilizando Enter', () => {
    cy.get('textarea[name="q"]')
      .type('QA Tester{enter}')

    cy.contains('QA').should('exist')
  })

  it('CT03 - Pesquisa com campo vazio', () => {
    cy.get('body').type('{enter}')

    cy.url().should('eq', 'https://www.google.com/')
  })

  it('CT04 - Verificar sugestões automáticas', () => {
    cy.get('textarea[name="q"]')
      .type('Futebol')

    cy.get('[role="listbox"]')
      .should('be.visible')
  })

  it('CT05 - Pesquisa com caracteres especiais', () => {
    cy.get('textarea[name="q"]')
      .type('@#$%{enter}')

    cy.url().should('include', '/search')
  })

  it('CT06 - Pesquisa com texto longo', () => {
    const textoLongo = 'Teste automatizado Cypress Google Pesquisa Funcional'

    cy.get('textarea[name="q"]')
      .type(`${textoLongo}{enter}`)

    cy.contains('Teste').should('exist')
  })
})
