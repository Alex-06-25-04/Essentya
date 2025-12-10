# Essentya — ProjectWork

## Breve descrizione
- Applicazione frontend dimostrativa per catalogo prodotti, carrello e customer care.
- Tecnologie: HTML, CSS, JavaScript (ES Modules), jQuery, Bootstrap, SweetAlert2.
- Fonte dati demo per prodotti: https://dummyjson.com/products

## Requisiti
- Browser moderno con supporto ES Modules.
- XAMPP o altro web server locale per servire la cartella (opzionale: aprire direttamente index.html).
- Connessione internet per CDN (Bootstrap, jQuery, font, ecc.).

Avvio locale
1. Posizionare la cartella nel DocumentRoot di XAMPP: `c:\xampp\htdocs\corso\ProjectWork`.
2. Aprire nel browser: http://localhost/corso/ProjectWork/ o aprire direttamente `index.html`.
3. Il tag script è configurato come module:
   `<script type="module" src="script/script.js" defer></script>`

## Struttura principale
- index.html — entry HTML e markup.
- style/style.css — stili globali.
- script/script.js — entry module (importa e inizializza i moduli).
- script/modules/
  - products.js — export: caricaProdotti()
  - ui.js — export: initUI(), scrollSlider()
  - cart.js — export: initCart()
  - auth.js — export: initAuth()
  - customerCare.js — export: initCustomerCare()
  - removeCard.js — export: initRemoveCard()
- json/CustomereCare.json — dati per la tabella customer care

## Responsabilità dei moduli
- products.js: fetch dei prodotti, raggruppamento per categoria e render delle card.
- ui.js: gestione ricerca, comportamento UI, funzione scrollSlider (esposta su window per bottoni inline).
- cart.js: logica carrello, aggiornamento quantità, riepilogo e checkout (senza integrazione pagamento reale).
- auth.js: toggle visibilità password, login/sign-up simulati, gestione navbar utente.
- customerCare.js: inizializzazione bootstrap-table e gestione modale informazioni.
- removeCard.js: gestione conferma rimozione card con SweetAlert2.

## Flusso di inizializzazione
- script/script.js importa i moduli e, al document ready, chiama:
  initUI(); initCustomerCare(); initAuth(); initCart(); initRemoveCard(); caricaProdotti();

## Note importanti
- Non modificare nomi di funzioni pubbliche usate in HTML (es. scrollSlider) se non si aggiorna anche il markup.
- Tutte le interazioni DOM si basano su jQuery; mantenere la dipendenza.
- JSON remoto per la tabella deve essere JSON valido (nessun commento).

## Attività consigliate per profilo junior (ordine suggerito)
1. Eseguire il progetto in locale e verificare console per errori.
2. Aggiungere fallback per immagini mancanti in products.js.
3. Persistenza carrello: salvare/storare lo stato in localStorage.
4. Migliorare parsing e formattazione dei prezzi (locale).
5. Aggiungere validazioni minime al form di checkout (client-side).
6. Aggiungere commenti JSDoc alle funzioni principali.
7. Eseguire linting con ESLint e configurare regole base.
8. Scrivere due test manuali: flusso aggiungi-rimuovi prodotto e login simulato.

## Contribuire
- Creare branch feature/descrizione-breve.
- Commit piccoli e con messaggi chiari.
- Aprire pull request con descrizione e passi per la verifica.

## Contatti tecnici
- Sezione header: `userNameNav`, `menuAccount`, `menuUtente` sono nodi usati per simulare stato autenticazione.
- Funzioni esposte su window: `scrollSlider` (necessaria per onclick inline generati dinamicamente).