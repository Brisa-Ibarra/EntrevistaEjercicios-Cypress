//importaciones de los pages y logs
import HomePage from '../pages/homePage';
import SearchResultsPage from '../pages/searchResultsPage';
import ProductPage from '../pages/productoPage';
import CarritoPage from '../pages/carritoPage';
import TestLogger from '../support/logger';

describe('CP004 - Validacion del carrito de compras', () => {
    // Agregue este caso de prueba con el objetivo de visitar la tienda online de Movistar, 
    // realizar la búsqueda del equipo A15, seleccionar el primer resultado, agregarlo al carrito de compras y 
    // validar el funcionamiento completo del carrito mediante operaciones de modificación de cantidad (hasta alcanzar el límite máximo)
    // y eliminación del producto.   
    beforeEach(() => {
        cy.viewport(1580, 950);
        HomePage.visit(); //visita la pagina
    });

    it('ABM Carrito', ()=> {
        HomePage.searchProduct('A15');
        SearchResultsPage.seleccionarPrimertProduct();
        
        ProductPage.addToCart();
        CarritoPage.openCart();
        
        CarritoPage.proceedToCheckout();
        CarritoPage.verifyCarritoIsVisible();
        
        cy.screenshot('CP004 - Se agrego al carrito', { capture: 'viewport', padding: 20});
        
        CarritoPage.increaseQuantity(2);

        CarritoPage.verifyMaxLimitMessage('Alcanzaste el máximo de 3 productos');
        cy.screenshot('CP004 - Se llego al limite de 3 productos', { capture: 'viewport', padding: 20});

        CarritoPage.removeItem();
        cy.screenshot('CP004 - Advertencia de vaciar el carrito', { capture: 'viewport', padding: 20});

        CarritoPage.confirmRemoval();
        cy.screenshot('CP004 - Se vacio el carrito', { capture: 'viewport', padding: 20});
    })

    afterEach(()=> {
        TestLogger.success('CP004 - completado correctamente')
    })

})