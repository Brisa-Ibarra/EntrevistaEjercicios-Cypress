import { Selectors, Timeouts } from '../support/selectors';
import HomePage from '../pages/homePage';
import filtrosPage from '../pages/filtrosPage';
import TestLogger from '../support/logger';

describe ('CPOO2 - Aplicar filtros', ()=> { 
    beforeEach(() => {
            cy.viewport(1580, 900);
            HomePage.visit(); //visita la pagina
    });
    it('filtra por memoria y precio', () => { 
        filtrosPage.filterByMemory('128GB')
        .filterByPrice();
        
        cy.get(Selectors.PRODUCT_ITEMS, { timeout: Timeouts.LONG })
        .should('be.visible')

        // Obtener resultados
        filtrosPage.getResultsCount().then((count) => {
            TestLogger.resultsCount(count);
            expect(count).to.be.greaterThan(0);
        })      
    })
    afterEach(() => {
        TestLogger.success('CP002 - completado exitosamente');
        cy.screenshot('CP002 - Filtros aplicados',{capture: 'viewport', padding: 20});
    })
}) 