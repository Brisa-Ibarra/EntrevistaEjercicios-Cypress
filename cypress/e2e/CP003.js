import HomePage from '../pages/homePage'
import ProductPage from '../pages/productoPage'
import TestLogger from '../support/logger'

describe ('CP003 - Validar cuotas en compra de equipo -cuota.60', () => {
    beforeEach(() => {
        cy.viewport(1280, 720);
        HomePage.visit();
    });

    it('Validar que no exista medio de pago con 60 cuotas', () => {
        HomePage.seleccionarTercerProducto();

        ProductPage.validarCuotas();
    })

    afterEach(()=>{
        TestLogger.success('Test CP003 finalizado');
    })

})