export function initCart() {
    // Acquista card
    $(document).on("click", ".acquistaCard", function () {
        const card = $(this).closest('.card');

        Swal.fire({
            title: 'Add it to your cart?',
            html:
                `
          <hr>
          <div class="contenitore">
            <div class="d-flex justify-content-center align-items-center" style="gap: 35px;">
              <label><input type="radio" name="decisione" value="yes"> Yes</label>
              <label><input type="radio" name="decisione" value="no"> No</label>
            </div>
          </div>`,
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: "Add",
            cancelButtonText: "Leave",
            preConfirm: () => {
                const selected = Swal.getPopup().querySelector('input[name="decisione"]:checked');
                if (!selected) {
                    Swal.showValidationMessage('Select one option');
                    return false;
                }
                return selected.value;
            }
        }).then((result) => {
            if (result.isConfirmed && result.value === "yes") {
                const title = card.find('.card-title').text();
                const price = card.find('.card-text:contains("Price:")').text();
                const imgSrc = card.find('img').attr('src');

                const productInCart =
                    `<div class="d-flex prodotto align-items-center border-bottom py-2 gap-2">
                  <img src="${imgSrc}" alt="${title}" width="60" class="rounded">
                  <div>
                         <strong>${title}</strong><br>
                         <span class="prezzo">${price}</span>
                         <div class="d-flex align-items-center gap-2 mt-2">
                            <button class="btn btn-sm decrement">-</button>
                            <span class="quantita">1</span>
                            <button class="btn btn-sm increment">+</button>
                         </div>
                  </div>

                  <button class="btn btn-sm rimuoviDalCarrello">
                  <i class="bi bi-trash"></i>
                  <i class="bi bi-trash2"</i>
                  </button>    
               </div>
               `;

                $('#contenutoCarrello').append(productInCart);
                $('#contenutoCarrello p').hide();
                aggiornaBottoneAcquisto();

                Swal.fire("Added", "The product has been added to your cart.", "success");
            }
        });
    });

    // Increment / decrement
    $(document).on("click", ".increment", function () {
        const quantitaElem = $(this).siblings(".quantita");
        let quantita = parseInt(quantitaElem.text());
        quantita++;
        quantitaElem.text(quantita);
        aggiornaTotale();
    });

    $(document).on("click", ".decrement", function () {
        const quantitaElem = $(this).siblings(".quantita");
        let quantita = parseInt(quantitaElem.text());
        if (quantita > 1) {
            quantita--;
            quantitaElem.text(quantita);
            aggiornaTotale();
        }
    });

    // Rimuovi dal carrello
    $(document).on("click", ".rimuoviDalCarrello", function () {
        Swal.fire({
            title: 'Do you really want to take this item out of your cart?',
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: "Remove",
            cancelButtonText: "Keep",
        }).then((result) => {
            if (result.isConfirmed) {
                $(this).closest('.d-flex').remove();
                Swal.fire({
                    title: 'Product removed from your cart!',
                    icon: 'success',
                    confirmButtonText: 'OK'
                });
            }

            if ($('#contenutoCarrello .d-flex').length === 0) {
                $('#contenutoCarrello').html('<p>Your cart is empty.</p>');
            }
            aggiornaBottoneAcquisto();
        });
    });

    // Vai a conferma
    $('#vaiAConferma').on('click', function () {
        step = 2;

        let riepilogo = '';
        let totale = 0;
        $('#contenutoCarrello .prodotto').each(function () {
            const titolo = $(this).find('strong').text();
            const prezzoTesto = $(this).find('span').text();
            const prezzo = parseFloat(prezzoTesto.replace(/[^\d.,]/g, '').replace(',', '.'));
            const quantita = parseInt($(this).find('.quantita').text());
            const subtotale = prezzo * quantita;
            totale += subtotale;
            riepilogo += `<p><strong>${titolo}</strong> x ${quantita} - $${subtotale.toFixed(2)}</p><br><br>`;
        });
        riepilogo += `<hr><p class="m-3 p-3" style="text-align: end; font-size: 20px;"><strong>Total:</strong> $${totale.toFixed(2)}</p>`;

        riepilogo +=
            `<form id="paymentForm">
            <h4>Card Details</h4>
            <div class="mb-3">
              <label class="form-label">Choose your payment method:</label>
              <div class="form-check">
                <input class="form-check-input" type="radio" name="paymentMethod" id="creditCard" value="credit" required>
                <label class="form-check-label" for="creditCard">
                  <i class="fas fa-credit-card text-primary"></i> Credit or Debit Card
                </label>
              </div>
              <div class="form-check">
                <input class="form-check-input" type="radio" name="paymentMethod" id="paypal" value="paypal">
                <label class="form-check-label" for="paypal">
                  <i class="fab fa-cc-paypal text-info"></i> PayPal
                </label>
              </div>
            </div>
            <div id="cardDetails" class="d-none">
              <div class="mb-3">
                <label for="cardNumber">Card Number</label>
                <input type="text" class="form-control" id="cardNumber" placeholder="1234 5678 9012 3456" min=0 maxlength=16 required>
              </div>
              <div class="mb-3">
                <label for="expiry">Expiry Date</label>
                <input type="text" class="form-control" id="expiry" placeholder="MM/YY" maxlength=5 required>
              </div>
              <div class="mb-3">
                <label for="cvv">CVV</label>
                <input type="text" class="form-control" id="cvv" placeholder="123" maxlength=3 required>
              </div>
            </div>
          </form>`;

        $('#riepilogoProdotti').html(riepilogo || '<p>Your cart is empty.</p>');
        aggiornaStep();

        $('input[name="paymentMethod"]').on('change', function () {
            if ($('#creditCard').is(':checked')) {
                $('#cardDetails').removeClass('d-none');
                $('#cardNumber, #expiry, #cvv').attr('required', true);
            } else {
                $('#cardDetails').addClass('d-none');
                $('#cardNumber, #expiry, #cvv').removeAttr('required');
            }
        });
    });

    $('#tornaIndietro').on('click', function () {
        step = 1;
        aggiornaStep();
    });

    $('#confermaOrdine').on('click', function () {
        const form = document.getElementById("paymentForm");

        if (!form.checkValidity()) {
            Swal.fire("Order Not Confirmed!", "Payment form is missing.", "error");
        } else {
            Swal.fire("Order Confirmed!", "Thank you for your purchase.", "success");
            $('#carrelloModal').modal('hide');
            step = 1;
            $('#contenutoCarrello').html('<p>Your cart is empty.</p>');
            $('#cardDetails').addClass('d-none');
            $('#vaiAConferma').hide();
            aggiornaStep();
        }

        $('#contenutoCarrello').html('<p>Your cart is empty.</p>');
        aggiornaBottoneAcquisto();
    });

    // inizializza stato bottone
    aggiornaBottoneAcquisto();
}

// mantiene il nome e la logica originale
function aggiornaTotale() {
    let totale = 0;
    $('#contenutoCarrello .d-flex').each(function () {
        const prezzoTesto = $(this).find('span').first().text();
        const prezzo = parseFloat(prezzoTesto.replace(/[^\d.,]/g, '').replace(',', '.'));
        const quantita = parseInt($(this).find('.quantita').text());
        totale += prezzo * quantita;
    });
    $('#totaleCarrello').text(`$${totale.toFixed(2)}`);
}

function aggiornaBottoneAcquisto() {
    if ($('#contenutoCarrello').children('.d-flex').length === 0) {
        $('#vaiAConferma').hide();
    } else {
        $('#vaiAConferma').show();
    }
}

// mantiene variabili globali usate dal resto del codice
let step = 1;

function aggiornaStep() {
    document.querySelectorAll(".step").forEach(el => {
        if (el.classList.contains(`step-${step}`)) {
            el.classList.remove('d-none');
        } else {
            el.classList.add('d-none');
        }
    });
}