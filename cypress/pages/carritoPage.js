import { Selectors, Timeouts } from "../support/selectors";
import TestLogger from '../support/logger';

class CarritoPage {
    verifyCarritoIsVisible() {
        cy.get(Selectors.CART_CONTAINER)
        .should('be.visible');
        return this;
    }

    openCart() {
        TestLogger.success('Abriendo carrito de compras')
        cy.get(Selectors.CART_ICON)
        .click();
        return this;
    }
    
    proceedToCheckout() {
        TestLogger.success('Procediendo al checkout')
        cy.get(Selectors.CHECKOUT_BTN).click();
        return this;
    }
    
    increaseQuantity(times = 1) {
        TestLogger.success(`Incrementando cantidad ${times} vez/veces`)
        for (let i = 0; i < times; i++) {  // Busca el botón usando el selector global QUANTITY_INCREASE
            cy.get(Selectors.QUANTITY_INCREASE, { timeout: Timeouts.SHORT })
            .should('be.visible') // should('be.visible'): Verifica que el botón sea visible en la página
            .and('not.be.disabled')// should('not.be.disable'): Verifica que el botón no este deshabilitado
            .click(); //Despues de verificar que está visible y habilitado, hace click
        
            cy.get(Selectors.QUANTITY_INCREASE, { timeout: Timeouts.SHORT })
            .should('be.enabled');
            TestLogger.success(`Incremento ${i + 1}/${times} completado`);
        }
        return this;
    }
    
    verifyMaxLimitMessage(message) {
        TestLogger.Verified(`Mensaje de límite: "${message}"`)
        cy.get(Selectors.AMOUNT_LIMIT)
        .should('contain', message);
        return this;
    }
    
    removeItem() {
        TestLogger.warning('Eliminando item del carrito')
        cy.get(Selectors.DELETE_ITEM).click();
        return this;
    }
    
    confirmRemoval() {
        TestLogger.success('Confirmando eliminación')
        cy.get(Selectors.CONFIRM_REMOVAL)
        .contains('Vaciar carrito')
        .click();
        return this;
    }
    
}

export default new CarritoPage();