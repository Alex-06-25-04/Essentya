export function initCustomerCare() {
    $("#contactLink").on("click", function (e) {
        e.preventDefault();
        $("#cardsContainer").addClass("d-none");
        $("#ContenutiCustomereCare").removeClass("d-none");

        if (!$("#tablejQuery").children().length > 0) {
            $("#tablejQuery").bootstrapTable({
                url: './json/CustomereCare.json',
                pagination: true,
                search: true,
                columns: [
                    { field: 'id', title: 'ID' },
                    { field: 'name', title: 'NAME' },
                    { field: 'age', title: 'AGE' },
                    { field: 'email', title: 'E-MAIL' },
                    { field: 'telefon', title: 'TELEFON' }
                ]
            });
            $("#tablejQuery").addClass("p-4 m-4 mt-3 table-warning w-75 m-auto");
            $("#tablejQuery thead").addClass("table-secondary");
        }
    });

    $("#tablejQuery").on("click-row.bs.table", function (e, row) {
        $("#infoModal .modal-title").text(`Information about ${row.name}`);
        $('#infoModal .modal-body').html(`
      <div class="container text-center mt-5">
          <p><strong>ID:</strong> ${row.id}</p>
          <p><strong>Name:</strong> ${row.name}</p>
          <p><strong>Age:</strong> ${row.age}</p>
          <p><strong>E-Mail:</strong> ${row.email}</p>
          <p><strong>Telefon:</strong> ${row.telefon}</p>
      </div>
    `);
        const modal = new bootstrap.Modal($('#infoModal'));
        modal.show();
    });
}