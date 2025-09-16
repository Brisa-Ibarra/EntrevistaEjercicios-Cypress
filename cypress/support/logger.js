class TestLogger {
    static search(productName) {
        cy.log(`\u{1F50D} Buscando producto: "${productName}"`);
    }

    static productFound(productName, actualName = '') {
        if (actualName) {
        cy.log(`\u{1F4F1} Producto encontrado: "${actualName}" ${productName ? `(Buscado: ${productName})` : ''}`);
        } else {
        cy.log(`\u{1F4F1} Producto encontrado`);
        }
    }

    static noResults(alternativeSearch = '') {
        cy.log(`\u{274C} No hay resultados${alternativeSearch ? `, buscando alternativa: "${alternativeSearch}"` : ''}`);
    }

    static selectingProduct(installments) {
        cy.log(`\u{1F504} Seleccionando producto con ${installments} cuotas sin interés`);
    }

    static selectingThirdProduct() {
        cy.log(`\u{1F538} Seleccionando el tercer producto de la lista`);
    }

    static installmentsVerified(installments) {
        cy.log(`\u{2705} Verificado: ${installments} cuotas sin interés`);
    }

    static Verified(installments) {
        cy.log(`\u{2705} Verificado: ${installments} cuotas`);
    }


    static pageLoaded(pageName) {
        cy.log(`\u{1F310} Página cargada: ${pageName}`);
    }

    static warning(message) {
        cy.log(`\u{26A0}\u{FE0F}  ${message}`);
    }

    static error(message) {
        cy.log(`\u{274C} ERROR: ${message}`);
    }

    static success(message) {
        cy.log(`\u{2705} ${message}`);
    }

    static resultsCount(count) {
    cy.log(`\u{1F4F1} ${count} equipos encontrados después de aplicar filtros`);
    }

    static filterByMemory(memory) {
        cy.log(`\u{1F4BE} Filtrado por memoria: ${memory}`);
    }

    static filterByPrice(range) {
        cy.log(` Filtrado por precio: ${range}`);
    }
}

export default TestLogger;