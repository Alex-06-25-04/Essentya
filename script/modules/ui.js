export function scrollSlider(id, amount) {
  const container = document.getElementById(id);
  const maxScroll = container.scrollWidth - container.clientWidth;
  const scrollAmount = amount * 300;

  let newScroll = container.scrollLeft + scrollAmount;

  if (newScroll < 0) {
    newScroll = 0;
  } else if (newScroll > maxScroll) {
    newScroll = maxScroll;
  }

  if (newScroll !== container.scrollLeft) {
    container.scrollTo({
      left: newScroll,
      behavior: 'smooth'
    });
  }
}

export function initUI() {
  $("#ContenutiCustomereCare").prepend("<h1 class='text-center mt-3'>Our customer service</h1>");

  $("#homeLink, #Home").on("click", function (e) {
    e.preventDefault();
    $("#cardsContainer").removeClass("d-none");
    $("#cardsContainer").css('display', 'flex');
    $("#ContenutiCustomereCare").addClass("d-none");
    if ($("#cardsContainer").children().length === 0) {
      caricaProdotti(); // chiamata globale presente nello scope principale
    }
  });

  $(document).on("submit", "#searchForm", function (e) {
    e.preventDefault();
    const testo = $("#barra").val().toLowerCase().trim();
    let trovati = 0;

    $(".card").each(function () {
      const voce = $(this).text().toLowerCase().trim();
      if (voce.includes(testo)) {
        $(this).show();
        trovati++;
      } else {
        $(this).hide();
      }
    });

    $(".Categoria").each(function () {
      const titolo = $(this).find("h1").text().toLowerCase().trim();
      const matchTitolo = titolo.includes(testo);
      const cardVisibili = $(this).find(".card:visible").length;

      if (matchTitolo) {
        $(this).show();
        $(this).find(".card").show();
        trovati += $(this).find(".card").length;
      } else if (cardVisibili > 0) {
        $(this).show();
      } else {
        $(this).hide();
      }
    });

    const cardVisibili = $(".card:visible").length;
    const categorieVisibili = $(".Categoria:visible").length;

    if (cardVisibili <= 1 || categorieVisibili === 0) {
      $(".translate-middle-y").hide();
    } else {
      $(".translate-middle-y").show();
    }

    if (trovati === 0) {
      if ($("#noResults").length === 0) {
        $("#cardsContainer").append("<p id='noResults' class='text-center mt-4 fs-4'>🔍 No Results Found.</p>");
      }
    } else {
      $("#noResults").remove();
    }
  });

  $("#barra").on("input", function () {
    const testoInserito = $("#barra").val().toLowerCase().trim();
    $("#noResults").remove();
    if (testoInserito === '') {
      $(".card, .Categoria").show();
      $(".translate-middle-y").show();
    }
  });
}