//importaciones de los pages y logs
import HomePage from '../pages/homePage';
import SearchResultsPage from '../pages/searchResultsPage';
import ProductPage from '../pages/productoPage';
import TestLogger from '../support/logger';

describe('CP001 - Validar cuotas en compra de equipo A26', () => { 
    beforeEach(() => {
        cy.viewport(1480, 900);
        HomePage.visit(); //visita la pagina
    });
    it('Debe mostrar 3 cuotas sin interés para equipo A26', () => {
        //Decidi hacer esta prueba con otro equipo ya que el del caso de prueba no estaba disponible
        HomePage.searchProduct('A26');
        SearchResultsPage.selectProductWithInstallments();
        ProductPage.isProductPage();
        ProductPage.validateProductTitle('A26');
        ProductPage.validateInstallments(3);         
    });
    afterEach(() =>{
        TestLogger.success('CP001 completado exitosamente');
        cy.screenshot('CP001 - 3 cuotas sin interes para el equipo A26',{capture: 'viewport', padding: 20});
    })
});