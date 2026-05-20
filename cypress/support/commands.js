/**
 * Realiza login no Google via UI.
 * Requer GOOGLE_EMAIL e GOOGLE_PASSWORD no arquivo .env
 *
 * Atenção: contas com 2FA ou verificação extra podem bloquear a automação.
 */
Cypress.Commands.add('loginGoogle', (emailArg, passwordArg) => {
  const email = emailArg || Cypress.env('GOOGLE_EMAIL') || Cypress.env('googleEmail')
  const password = passwordArg || Cypress.env('GOOGLE_PASSWORD') || Cypress.env('googlePassword')

  if (!email || !password) {
    throw new Error(
      'Defina GOOGLE_EMAIL e GOOGLE_PASSWORD no arquivo .env na raiz do projeto.'
    )
  }

  cy.session(
    ['google-login', email],
    () => {
      cy.visit('/')

      cy.get('a[href*="accounts.google.com"], a[aria-label*="Fazer login"], a[aria-label*="Sign in"]')
        .first()
        .click({ force: true })

      cy.origin(
        'https://accounts.google.com',
        { args: { email, password } },
        ({ email, password }) => {
          cy.get('input[type="email"]', { timeout: 20000 })
            .should('be.visible')
            .type(email, { log: false })

          cy.get('#identifierNext, button[type="button"]')
            .contains(/Próximo|Next|Avançar/i)
            .click()

          cy.get('input[type="password"]', { timeout: 20000 })
            .should('be.visible')
            .type(password, { log: false })

          cy.get('#passwordNext, button[type="button"]')
            .contains(/Próximo|Next|Avançar/i)
            .click()
        }
      )

      cy.url({ timeout: 30000 }).should('not.include', 'accounts.google.com/signin')
    },
    {
      validate() {
        cy.visit('/')
        cy.get('a[href*="accounts.google.com"], a[aria-label*="Fazer login"], a[aria-label*="Sign in"]')
          .should('not.exist')
      },
    }
  )
})
