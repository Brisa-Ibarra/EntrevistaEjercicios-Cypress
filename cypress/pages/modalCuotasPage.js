import { Selectors, Timeouts } from '../support/selectors';
import TestLogger from '../support/logger';

class ModalPage {
    abrirModal() {
        cy.get(Selectors.OPEN_INSTALLMENTS_MODAL, {timeout: Timeouts.MEDIUM})
        .should('be.visible')
        .click();
        TestLogger.pageLoaded('Modal de cuotas abierto');
        return this;
    }

    seleccionarBanco(banco) {
        cy.get(Selectors.BANK_SELECTOR).click();
        cy.get(Selectors.MENU_ITEMS).contains(banco).click();
        TestLogger.success(`Banco seleccionado: ${banco}`);
        return this;
    }

    seleccionarTarjeta(tarjeta) {
        cy.get(Selectors.CARD_SELECTOR).click();
        cy.get(Selectors.cardOption(tarjeta)).click();
        TestLogger.success(`Tarjeta seleccionada: ${tarjeta}`);
        return this;
    }

    verificarNoTieneCuotas(cuotas) {
        cy.get(Selectors.INSTALLMENTS_TABLE, { timeout: Timeouts.SHORT })
            .should('not.contain.text', `${cuotas} cuotas`);

        cy.get(Selectors.INSTALLMENTS_MODAL)
            .should('be.visible')
            .screenshot(`CP003-sin-${cuotas}-cuotas`);
        
        TestLogger.Verified(`No existen ${cuotas} cuotas`);
        return this;
    }
}

export default new ModalPage();