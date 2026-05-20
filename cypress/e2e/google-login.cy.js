describe('Login no Google', () => {

  beforeEach(() => {

    const email = Cypress.env('GOOGLE_EMAIL')
    const password = Cypress.env('GOOGLE_PASSWORD')

    if (!email || !password) {
      throw new Error(
        'Defina GOOGLE_EMAIL e GOOGLE_PASSWORD no arquivo .env na raiz do projeto.'
      )
    }

    cy.loginGoogle(email, password)
  })

  it('deve acessar o Google autenticado', () => {
    cy.visit('/')

    cy.get('a[href*="accounts.google.com"], a[aria-label*="Fazer login"], a[aria-label*="Sign in"]')
      .should('not.exist')

    cy.get('a[aria-label*="Conta do Google"], a[aria-label*="Google Account"], img[alt*="Google Account"]')
      .should('exist')
  })
})

