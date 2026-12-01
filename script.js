let loginTab = document.querySelector("#login-tab");
let registerTab = document.querySelector("#register-tab");

let loginForm = document.querySelector("#login-form");
let registerForm = document.querySelector("#register-form");

let loginEmail = document.querySelector("#login-email");

//تب ثبتنام

registerTab.addEventListener("click", function () {

    message.textContent = "";
    message.className = "";

    loginForm.classList.add("hidden");

    registerForm.classList.remove("hidden");

    loginTab.classList.remove("active");

    registerTab.classList.add("active");

    registerForm.reset();

});


// تب ورود

loginTab.addEventListener("click", function () {

    message.textContent = "";
    message.className = "";

    registerForm.classList.add("hidden");

    loginForm.classList.remove("hidden");

    registerTab.classList.remove("active");

    loginTab.classList.add("active");

    loginForm.reset();

});


//دکمه نمایش رمز عبور
let loginPassword = document.querySelector("#login-password");
let togglePassword = document.querySelector(".toggle-password");

togglePassword.addEventListener("click", function () {

    if (loginPassword.type === "password") {

        loginPassword.type = "text";

        togglePassword.textContent = "مخفی کردن";

    } else {

        loginPassword.type = "password";

        togglePassword.textContent = "نمایش";

    }

});

//اعتبار سنجی

let registerName = document.querySelector("#register-name");

let registerEmail = document.querySelector("#register-email");

let registerPassword = document.querySelector("#register-password");

let confirmPassword = document.querySelector("#confirm-password");

let message = document.querySelector("#message");

let registerFormElement = document.querySelector("#register-form");

registerFormElement.addEventListener("submit", function (event) {

    event.preventDefault();
    message.className = "message-error";

    if (
        registerName.value.trim() === "" ||
        registerEmail.value.trim() === "" ||
        registerPassword.value.trim() === "" ||
        confirmPassword.value.trim() === ""
    ) {

        message.textContent = "لطفاً تمام فیلدها را تکمیل کنید.";

        return;
    }

    if (registerName.value.trim().length < 3) {
        message.textContent = "نام و نام خانوادگی باید حداقل ۳ کاراکتر باشد.";
        return;
    }

    if (!isValidEmail(registerEmail.value.trim())) {

        message.textContent = "لطفاً یک ایمیل معتبر وارد کنید.";

        return;
    }

    if (registerPassword.value.length < 8) {

        message.textContent = "رمز عبور باید حداقل ۸ کاراکتر باشد.";

        return;
    }
    if (registerPassword.value !== confirmPassword.value) {
    message.textContent = "رمز عبور و تکرار آن یکسان نیستند.";
    return;
}
    message.className = "message-success";
    message.textContent = "تمام فیلدها تکمیل شده‌اند.";

    registerFormElement.reset();

});

//Regex
function isValidEmail(email) {

    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return emailPattern.test(email);

}


//فرم ورود
loginForm.addEventListener("submit", function (event) {
    event.preventDefault();
    message.className = "message-error";

    if (
        loginEmail.value.trim() === "" ||
        loginPassword.value.trim() === ""
    ) {
        message.textContent = "لطفاً ایمیل و رمز عبور را وارد کنید.";
        return;
    }
    if (!isValidEmail(loginEmail.value.trim())) {
        message.textContent = "لطفاً یک ایمیل معتبر وارد کنید.";
        return;
    }
    if (loginPassword.value.length < 8) {
        message.textContent = "رمز عبور باید حداقل ۸ کاراکتر باشد.";
        return;
    }
    message.className = "message-success";
    message.textContent = "اطلاعات ورود با موفقیت بررسی شد.";

    loginForm.reset();

});