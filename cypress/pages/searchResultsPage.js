import { Selectors, Timeouts } from '../support/selectors';
import TestLogger from '../support/logger';

class SearchResultsPage {
    selectProductWithInstallments() {
        TestLogger.selectingProduct(3); 
        // Buscar producto con 3 cuotas sin interés
        cy.get(`${Selectors.MSI_BADGE}:contains("3 cuotas sin interés")`, { timeout: Timeouts.LONG })
            .first()
            .click();
    }

    seleccionarPrimertProduct() {
        TestLogger.selectingProduct('primer producto');
        // Seleccionar siempre el primer producto de la lista
        cy.get(Selectors.PRODUCT_ITEMS, { timeout: Timeouts.LONG })
            .first()
            .click();

        TestLogger.productFound('', 'Primer producto')
        
        return this;
    }
}

export default new SearchResultsPage();