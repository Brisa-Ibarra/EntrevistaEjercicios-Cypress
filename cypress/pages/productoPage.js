import { Selectors, Timeouts } from '../support/selectors';
import TestLogger from '../support/logger';
import ModalPage from './modalCuotasPage';

class ProductPage {
    validateProductTitle(expectedName) {
        cy.get(Selectors.PAGE_TITLE, { timeout: Timeouts.LONG })
            .should('be.visible')
            .and('contain.text', expectedName);
        
        TestLogger.productFound(expectedName);
        return this;
    }

    validateInstallments(installments = 3) {
        cy.get(Selectors.PRICE_SECTION, { timeout: Timeouts.LONG })
            .should('be.visible')
            .and('contain.text', `${installments} cuotas sin interés`)
        
        TestLogger.installmentsVerified(installments);
        return this;
    }

    isProductPage() {
        cy.get(Selectors.PRODUCT_INFO, { timeout: Timeouts.VERY_LONG }).should('be.visible');
        cy.get(Selectors.PAGE_TITLE, { timeout: Timeouts.MEDIUM }).should('be.visible');
        TestLogger.pageLoaded('Product Page');
        return this;
    }

    addToCart() {
        TestLogger.success('Agregando producto al carrito')
        cy.get(Selectors.PRODUCT_SWATCH).click();
        cy.get(Selectors.CART_CLOSE_BTN).click();
        cy.wait(2000);
        return this;
    }

    validarCuotas() {
        TestLogger.success('Validando que NO exita 60 cuotas para Credicoop Visa')
        ModalPage
            .abrirModal()
            .seleccionarBanco('Credicoop')
            .seleccionarTarjeta('Visa')
            .verificarNoTieneCuotas(60)
        
        TestLogger.success('Validación completada - No existen 60 cuotas');

        return this;
    }
}

export default new ProductPage();