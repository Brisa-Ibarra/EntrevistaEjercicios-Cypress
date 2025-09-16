import { Selectors, Timeouts } from '../support/selectors';
import TestLogger from '../support/logger';

class HomePage {
    visit() {
    cy.visit('https://tiendaonline.movistar.com.ar');
    cy.get('body').should('be.visible');
    TestLogger.pageLoaded('Home Page');
    return this;
    }

    searchProduct(productName) {
        TestLogger.search(productName);
        cy.get(Selectors.SEARCH_ICON).click();
        cy.get(Selectors.SEARCH_INPUT, { timeout: Timeouts.SHORT })
            .should('be.visible')
            .type(`${productName}{enter}`);
        return this;
    }

    seleccionarTercerProducto() {
        cy.get(Selectors.PRODUCT_ITEMS, { timeout: Timeouts.LONG})
            .should('have.length.at.least', 3)
            .eq(2)
            .click();       
        TestLogger.selectingThirdProduct('producto seleccionado');
        return this;
    }
}

export default new HomePage();