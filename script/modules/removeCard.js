export function initRemoveCard() {
    $(document).on("click", ".rimuoviCard", function () {
        const card = $(this).closest('.card');
        Swal.fire({
            title: "Why do you want to remove this product?",
            html: `
      <hr>
        <div class="contenitore d-flex justify-content-center align-items-center">
          <div class="d-flex flex-column">
            <label><input type="checkbox" class="motivo"> I don't like it!</label><br>
            <label><input type="checkbox" class="motivo"> Too expensive!</label><br>
            <label><input type="checkbox" class="motivo"> Not relevant..</label>
          </div>
        </div>
      `,
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: "Delete",
            cancelButtonText: "Cancel",
            preConfirm: () => {
                const CheckboxSelezionato = Swal.getPopup().querySelectorAll('.motivo:checked');
                if (CheckboxSelezionato.length === 0) {
                    Swal.showValidationMessage('Select at least one reason');
                    return false;
                }
            }
        }).then((result) => {
            if (result.isConfirmed) {
                card.fadeOut(500, function () {
                    $(this).remove();
                    Swal.fire("Deleted", "The product has been removed.", "success");
                });
            }
        });
    });
}