export function caricaProdotti() {
    fetch("https://dummyjson.com/products")
        .then(res => res.json())
        .then(data => {
            const prodottiRaggruppati = {};

            data.products.forEach(prodotto => {
                const categoria = prodotto.category;
                if (!prodottiRaggruppati[categoria]) {
                    prodottiRaggruppati[categoria] = [];
                }
                prodottiRaggruppati[categoria].push(prodotto);
            });

            Object.keys(prodottiRaggruppati).forEach(categoria => {
                const prodotti = prodottiRaggruppati[categoria];
                const idCategoria = `sezione-${categoria.replace(/\s+/g, '-')}`;

                const sezione = ` 
          <div class="mb-5 mt-5 rounded-4 Categoria position-relative" style="margin-left: 200px;">
            <h1 class="text-black text-center text-uppercase border-bottom mb-4 CategoriA">${categoria}</h1>
            <button onclick="scrollSlider('${idCategoria}', -1)" class="btn btn-light btn-sm bg-info position-absolute top-50 start-0 translate-middle-y z-1">←</button>
            <div class="scroll-container d-flex overflow-hidden gap-3 px-5" id="${idCategoria}"></div>
            <button onclick="scrollSlider('${idCategoria}', 1)" class="btn btn-light btn-sm bg-info position-absolute top-50 end-0 translate-middle-y z-1">→</button>
          </div>
        `;
                $("#cardsContainer").append(sezione);

                prodotti.forEach(prodotti => {
                    const cards = `
            <div class="card rounded-3" style="width: 250px; flex-shrink: 0;">
              <img src="${prodotti.thumbnail}" class="card-img-top" alt="${prodotti.title}">
              <div class="card-body d-flex flex-column">
                <h5 class="card-title">${prodotti.title}</h5>
                <div style="font-size: 90%" class="cardDetails">
                  <p class="card-text" style="font-size: 70%;"><strong>Description:</strong> ${prodotti.description}</p>
                  <div class="cardDetails">
                    <p class="card-text" style="font-size: 65%;"><strong>Tags:</strong> ${prodotti.tags}</p>
                    <p class="card-text" style="font-size: 75%;"><strong>Brand:</strong><br> ${prodotti.brand ?? 'Not Specified'}</p>
                  </div>
                  <div class="cardPrice d-flex justify-content-between align-items-center mt-2">
                    <p class="card-text mb-0 ms-auto ml-5" id="prezzo"><strong>Price:</strong> $${prodotti.price}</p>
                  </div>
                  <details>
                    <summary><strong>DETAILS</strong></summary>
                    <p class="card-text" style="font-size: 70%">
                      ⭐ Average rating: ${prodotti.rating}<br>
                      <span title="date: ${prodotti.reviews?.[0]?.date}">💬 Review: ${prodotti.reviews?.[0]?.comment || "No reviews available"}</span><br>
                      <span title="${prodotti.reviews?.[0]?.reviewerEmail || "Anonymous"}">👤 User: ${prodotti.reviews?.[0]?.reviewerName || "Anonymous"}</span>
                    </p>
                  </details>
                  <button class="btn btn-success btn-sm acquistaCard d-block mx-auto me-5 mt-2">Buy</button>
                  <button class="btn btn-warning btn-sm rimuoviCard mt-5">Remove</button>
                </div>
              </div>
            </div>
          `;
                    $(`#${idCategoria}`).append(cards);
                });
            });
        })
        .catch(err => console.error("Errore nel caricamento prodotti:", err));
}