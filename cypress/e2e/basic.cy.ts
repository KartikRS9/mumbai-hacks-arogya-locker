/// <reference types="cypress" />

describe('ArogyaLocker Core Flows', () => {
    beforeEach(() => {
        cy.visit('http://localhost:5173');
    });

    it('should load the dashboard and show onboarding', () => {
        cy.contains('Welcome to ArogyaLocker!').should('be.visible');
        cy.contains('Skip').click();
        cy.contains('Hello, Kart').should('be.visible');
    });

    it('should navigate to Health Locker', () => {
        // Close onboarding if present
        cy.get('body').then(($body) => {
            if ($body.find('button:contains("Skip")').length > 0) {
                cy.contains('Skip').click();
            }
        });

        cy.contains('Health Locker').click();
        cy.url().should('include', '/locker');
        cy.contains('No documents found').should('be.visible');
    });

    it('should open Reminder modal', () => {
        cy.contains('Skip').click({ force: true });
        cy.contains('Set Reminder').click();
        cy.contains('Reminder Title').should('be.visible');
        cy.get('input[placeholder="e.g. Take Metformin"]').type('Vitamin D');
        cy.contains('button', 'Set Reminder').click();
    });
});
