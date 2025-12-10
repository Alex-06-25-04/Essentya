// Entry module — non contiene logiche, importa i moduli e inizializza
import { caricaProdotti } from './modules/products.js';
import { initUI, scrollSlider } from './modules/ui.js';
import { initCart } from './modules/cart.js';
import { initAuth } from './modules/auth.js';
import { initCustomerCare } from './modules/customerCare.js';
import { initRemoveCard } from './modules/removeCard.js';

window.scrollSlider = scrollSlider; // rimane accessibile per onclick generati dinamicamente

$(document).ready(function () {
  initUI();
  initCustomerCare();
  initAuth();
  initCart();
  initRemoveCard();
  caricaProdotti(); // mantiene la chiamata iniziale identica
});