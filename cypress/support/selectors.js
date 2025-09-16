// Selectores globales para evitar repetirlos
export const Selectors = {
  // Elementos para la Búsqueda
    SEARCH_ICON: '#search_action',
    SEARCH_INPUT: '[name="q"]',
    
    // Resultados de la busqueda 
    NO_RESULTS: '.no-results',
    PRODUCT_LIST: 'ol.products.list.items.product-items',
    PRODUCT_ITEMS: '[data-testid="product-item"], .product-item, .card-product',
    MSI_BADGE: '.MSI.show',
    PRODUCT_LINK: '.product-link, a.product-item-link, a',
    
    // Elementos del Producto
    PAGE_TITLE: 'h1.page-title',
    PRODUCT_INFO: '.product-info-main',
    PRODUCT_MEDIA: '.product.media',
    PRICE_SECTION: '#tab_card > .price_information > .price-content',
    PRODUCT_SWATCH: '#swatch_attribute_card',
    ADD_TO_CART_BTN: '.tocart, .add-to-cart, button[type="submit"',
    CART_CONTAINER: '.cart-container',
    CART_CLOSE_BTN: '.btn-secondary',
    CART_ICON: '.showcart',
    CHECKOUT_BTN: ':nth-child(6) > .secondary > .action, .checkout',
    QUANTITY_INCREASE: '.qty-increase',
    AMOUNT_LIMIT: '#amountlimit',
    DELETE_ITEM: '.action-delete, .remove-item',
    CONFIRM_REMOVAL:'.action-primary > span',

    // Elementos de los filtros
    FILTERS_SECTION: '#filters-items',
    FILTER_ITEM: '.filter-item',
    FILTER_TITLE: '.filter-title',
    FILTER_CONTENT: '.filter-content',
    MEMORY_FILTER: '.filter-item.memory',
    PRICE_FILTER: '.filter-item:has(.filter-title:contains("Precio"))',
    PRICE_OPTION: '[data-value="300000_600000"] a', //Tome de ejemplo este rango ya que el del caso de prueba no esta disponible
    MEMORY_OPTION: '.filter-item.memory .filter-content span',
  
    // Resultados
    TOTAL_PRODUCTS: '.total-products > p',

    //Modal
    OPEN_INSTALLMENTS_MODAL: '#open-installments-modal',
    BANK_SELECTOR: '#bankSelector',
    CARD_SELECTOR: '#cardSelector',
    INSTALLMENTS_MODAL: '.installments-modal',
    INSTALLMENTS_TABLE: '.installments-table',
    MENU_ITEMS: '.ui-menu-item',
    cardOption: (tarjeta) => `[data-card="${tarjeta}"]`
    };

    // Timeouts globales
    export const Timeouts = {
    SHORT: 5000,
    MEDIUM: 8000,
    LONG: 10000,
    VERY_LONG: 15000
};