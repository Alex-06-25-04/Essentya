export function initAuth() {
    document.getElementById("BottoneIcona").addEventListener("click", function () {
        const passwordInput = document.getElementById('passwordInput');
        const isPassword = passwordInput.type === 'password';
        passwordInput.type = isPassword ? 'text' : 'password';
        this.classList.toggle("bi-eye");
        this.classList.toggle("bi-eye-slash");
    });

    document.getElementById("BottoneIcona2").addEventListener("click", function () {
        const password = document.getElementById('password');
        const Leggibile = password.type === 'password';
        password.type = Leggibile ? 'text' : 'password';
        this.classList.toggle("bi-eye");
        this.classList.toggle("bi-eye-slash");
    });

    // Funziona per verificare la lunghezza della password
    // mantiene nome e comportamento
    function validatePasswordLocal(password) {
        return password.length >= 8;
    }

    // login
    document.getElementById("loginForm").addEventListener("submit", function (event) {
        event.preventDefault();
        const email = document.getElementById('emailInput').value;
        const Password = document.getElementById('passwordInput').value;
        const passwordError = document.getElementById("passwordError");

        if (validatePasswordLocal(Password)) {
            passwordError.classList.add('d-none');
            const nomeUtente = email.split('@')[0];
            document.getElementById('userNameNav').textContent = nomeUtente;
            document.getElementById("menuAccount").classList.add("d-none");
            document.getElementById("menuUtente").classList.remove("d-none");
            const loginModal = bootstrap.Modal.getInstance(document.getElementById('loginModal'));
            loginModal.hide();
            this.reset();
        } else {
            passwordError.classList.remove('d-none');
        }
    });

    // sign-up
    document.getElementById("Form2").addEventListener("submit", function (event) {
        event.preventDefault();
        const e_mail = document.getElementById('email').value;
        const passWord = document.getElementById("password").value;
        const Error = document.getElementById("Error");

        if (validatePasswordLocal(passWord)) {
            Error.classList.add('d-none');
            effettuaLogin(e_mail);
            $('#SignModal').modal('hide');
        } else {
            Error.classList.remove('d-none');
        }
    });

    // mantiene nome funzione
    window.effettuaLogin = function effettuaLogin(email) {
        const nome = email.split('@')[0];
        document.getElementById("userNameNav").textContent = nome.charAt(0).toLowerCase() + nome.slice(1);
        document.getElementById("menuAccount").classList.add("d-none");
        document.getElementById("menuUtente").classList.remove("d-none");
    };

    document.getElementById("logoutBtn").addEventListener("click", function () {
        document.getElementById("menuUtente").classList.add("d-none");
        document.getElementById("menuAccount").classList.remove("d-none");
        alert("Logout effettuato.");
    });

    $("#apriSignUp").on("click", function () {
        const logIn = bootstrap.Modal.getInstance(document.getElementById("loginModal"));
        const signUp = new bootstrap.Modal(document.getElementById("SignModal"));
        logIn.hide();
        signUp.show();
    });

    $("#tornaAlLogin").on("click", function (e) {
        e.preventDefault();
        const sign = bootstrap.Modal.getInstance(document.getElementById("SignModal"));
        const log = new bootstrap.Modal(document.getElementById("loginModal"));
        sign.hide();
        log.show();
    });
}