// ==========================
// NAME VALIDATION
// ==========================

const fullName = document.getElementById("fullname");

fullName.addEventListener("keypress", function (e) {

    const char = String.fromCharCode(e.which);

    if (!/[A-Za-z\s]/.test(char)) {

        e.preventDefault();

        alert("Only alphabets are allowed in the Name field.");
    }
});

// ==========================
// EMAIL VALIDATION
// ==========================

const signupEmail = document.getElementById("email");

signupEmail.addEventListener("blur", function () {

    const email = this.value.trim().toLowerCase();

    if (
        email !== "" &&
        !email.endsWith("@gmail.com")
    ) {

        alert("Please enter valid email address");

        this.value = "";

        this.focus();
    }
});

// ==========================
// PASSWORD TOGGLE
// ==========================

const password =
document.getElementById("password");

const confirmPassword =
document.getElementById("confirmPassword");

document
.getElementById("togglePassword")
.addEventListener("click", function () {

    const type =
        password.type === "password"
            ? "text"
            : "password";

    password.type = type;

    this.innerHTML =
        type === "password"
            ? '<i class="fa-solid fa-eye"></i>'
            : '<i class="fa-solid fa-eye-slash"></i>';
});

document
.getElementById("toggleConfirmPassword")
.addEventListener("click", function () {

    const type =
        confirmPassword.type === "password"
            ? "text"
            : "password";

    confirmPassword.type = type;

    this.innerHTML =
        type === "password"
            ? '<i class="fa-solid fa-eye"></i>'
            : '<i class="fa-solid fa-eye-slash"></i>';
});

// ==========================
// SIGNUP FORM
// ==========================

document
.getElementById("signupForm")
.addEventListener("submit", function (e) {

    e.preventDefault();

    const name =
        document
            .getElementById("fullname")
            .value
            .trim();

    const email =
        document
            .getElementById("email")
            .value
            .trim()
            .toLowerCase();

    const password =
        document
            .getElementById("password")
            .value;

    const confirmPassword =
        document
            .getElementById("confirmPassword")
            .value;

    const role =
        document
            .getElementById("role")
            .value;

    const terms =
        document
            .getElementById("terms")
            .checked;

    // ==========================
    // NAME CHECK
    // ==========================

    const nameRegex = /^[A-Za-z ]+$/;

    if (!nameRegex.test(name)) {

        alert(
            "Name should contain only alphabets."
        );

        return;
    }

    // ==========================
    // GMAIL CHECK
    // ==========================

    const gmailPattern =
        /^[a-zA-Z0-9._%+-]+@gmail\.com$/;

    if (!gmailPattern.test(email)) {

        alert(
            "Only Gmail addresses are allowed."
        );

        return;
    }

    // ==========================
    // PASSWORD MATCH
    // ==========================

    if (password !== confirmPassword) {

        alert(
            "Passwords do not match."
        );

        return;
    }

    // ==========================
    // PASSWORD LENGTH
    // ==========================

    if (password.length < 6) {

        alert(
            "Password must be at least 6 characters."
        );

        return;
    }

    // ==========================
    // TERMS CHECK
    // ==========================

    if (!terms) {

        alert(
            "Please accept Privacy Policy and Terms."
        );

        return;
    }

    // ==========================
    // SAVE USER
    // ==========================

    const userData = {

        name: name,
        email: email,
        password: password,
        role: role
    };

    localStorage.setItem(
        "registeredUser",
        JSON.stringify(userData)
    );

    window.location.href =
        "login.html";
});