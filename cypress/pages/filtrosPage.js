import { Selectors, Timeouts } from "../support/selectors";
import TestLogger from "../support/logger";
class filtrosPage {
    filterByMemory(memory = '128GB') {
        // Selector específico para memoria
        cy.get(Selectors.MEMORY_FILTER).find(Selectors.FILTER_TITLE)
            .click();
            
        cy.get(Selectors.MEMORY_FILTER).find(Selectors.FILTER_CONTENT)
            .should('be.visible')
            .find('span')
            .contains(memory).click();
        
        TestLogger.filterByMemory(memory);
        return this;
    }

    filterByPrice() {
        // Selector específico para precio (segundo elemento)
        cy.contains(Selectors.FILTER_TITLE, 'Precio')
            .click();      
        // Selecciona el rango de precio guardado en price_option
        cy.get(Selectors.PRICE_OPTION)
            .should('be.visible')
            .click({ force: true });
        
        TestLogger.filterByPrice('$300.000 - $600.000') //Tome de ejemplo este rango ya que el del caso de prueba no esta disponible
        return this;
    }

    getResultsCount() {
        return cy.get(Selectors.TOTAL_PRODUCTS, { timeout: Timeouts.LONG })
            .first()
            .then(($element) => {
                const text = $element.text();
                const numbers = text.match(/\d+/g);
                return numbers ? parseInt(numbers[0]) : 0;
            });
    }
}

export default new filtrosPage();