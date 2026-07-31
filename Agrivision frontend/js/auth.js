/*==================================================
 AGRIVISION AUTH SYSTEM
 auth.js
==================================================*/

document.addEventListener("DOMContentLoaded", () => {

    /*=========================================
      ELEMENTS
    =========================================*/

    const loginForm = document.getElementById("loginForm");

    const email = document.getElementById("loginEmail");

    const password = document.getElementById("loginPassword");

    const togglePassword = document.getElementById("togglePassword");

    const loginBtn = document.querySelector(".login-btn");

    const rememberCheck = document.getElementById("rememberMe");
    /*=========================================
      SHOW / HIDE PASSWORD
    =========================================*/

    if (togglePassword) {

        togglePassword.addEventListener("click", () => {

            if (password.type === "password") {

                password.type = "text";

                togglePassword.classList.remove("fa-eye");

                togglePassword.classList.add("fa-eye-slash");

            } else {

                password.type = "password";

                togglePassword.classList.remove("fa-eye-slash");

                togglePassword.classList.add("fa-eye");

            }

        });

    }

    /*=========================================
      LOAD REMEMBERED EMAIL
    =========================================*/

    const savedEmail = localStorage.getItem("agrivision_email");

    if (savedEmail && email) {

        email.value = savedEmail;

        if (rememberCheck) {
            rememberCheck.checked = true;
        }

    }

    /*=========================================
      EMAIL VALIDATION
    =========================================*/

    function validEmail(mail) {

        const pattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        return pattern.test(mail);

    }

    /*=========================================
      LOGIN FORM
    =========================================*/

    if (loginForm) {

        loginForm.addEventListener("submit", (e) => {

            e.preventDefault();

            const userEmail = email.value.trim();

            const userPassword = password.value.trim();

            /* Empty */

            if (userEmail === "" || userPassword === "") {

                alert("Please fill all fields.");

                return;

            }

            /* Email */

            if (!validEmail(userEmail)) {

                alert("Invalid Email Address.");

                email.focus();

                return;

            }

            /* Password */

            if (userPassword.length < 6) {

                alert("Password must be at least 6 characters.");

                password.focus();

                return;

            }

            /* Remember */

            if (rememberCheck.checked) {

                localStorage.setItem(
                    "agrivision_email",
                    userEmail
                );

            } else {

                localStorage.removeItem(
                    "agrivision_email"
                );

            }

            /* Loading */

            loginBtn.disabled = true;

            loginBtn.innerHTML =
                '<i class="fa-solid fa-spinner fa-spin"></i> Logging In...';

            setTimeout(() => {

                loginBtn.innerHTML =
                    '<i class="fa-solid fa-circle-check"></i> Success';

                loginBtn.style.background = "#16A34A";

                /* Backend Ready */

                /*
                fetch("http://127.0.0.1:8000/login",{

                    method:"POST",

                    headers:{
                        "Content-Type":"application/json"
                    },

                    body:JSON.stringify({

                        email:userEmail,

                        password:userPassword

                    })

                })

                */

                setTimeout(() => {

                    window.location.href =
                        "dashboard.html";

                }, 1200);

            }, 1500);

        });

    }

    /*=========================================
      ENTER KEY
    =========================================*/

    document.addEventListener("keypress", (e) => {

        if (e.key === "Enter") {

            if (loginForm) {

                loginForm.requestSubmit();

            }

        }

    });

    /*=========================================
      INPUT ANIMATION
    =========================================*/

    const inputs = document.querySelectorAll("input");

    inputs.forEach(input => {

        input.addEventListener("focus", () => {

            input.style.transform = "scale(1.02)";

        });

        input.addEventListener("blur", () => {

            input.style.transform = "scale(1)";

        });

    });

    console.log("AgriVision Login Ready");

});

/*==================================================
 SIGNUP SUPPORT
==================================================*/

const signupForm = document.getElementById("signupForm");

if (signupForm) {

    const fullName = document.getElementById("fullname");
    const email = document.getElementById("email");
    const mobile = document.getElementById("mobile");
    const password = document.getElementById("password");
    const confirmPassword = document.getElementById("confirmPassword");
   
    const togglePassword = document.getElementById("togglePassword");
    const toggleConfirm = document.getElementById("toggleConfirm");

    /*==============================
      SHOW PASSWORD
    ==============================*/

    if (togglePassword) {

        togglePassword.addEventListener("click", () => {

            if (password.type === "password") {

                password.type = "text";

                togglePassword.classList.replace("fa-eye", "fa-eye-slash");

            } else {

                password.type = "password";

                togglePassword.classList.replace("fa-eye-slash", "fa-eye");

            }

        });

    }

    if (toggleConfirm) {

        toggleConfirm.addEventListener("click", () => {

            if (confirmPassword.type === "password") {

                confirmPassword.type = "text";

                toggleConfirm.classList.replace("fa-eye", "fa-eye-slash");

            } else {

                confirmPassword.type = "password";

                toggleConfirm.classList.replace("fa-eye-slash", "fa-eye");

            }

        });

    }

    /*==============================
      EMAIL VALIDATION
    ==============================*/

    function validEmail(mail) {

        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail);

    }

    /*==============================
      MOBILE VALIDATION
    ==============================*/

    function validMobile(number) {

        return /^[6-9]\d{9}$/.test(number);

    }

    /*==============================
      SUBMIT
    ==============================*/

    signupForm.addEventListener("submit", function (e) {

        e.preventDefault();

        if (fullName.value.trim().length < 3) {

            alert("Enter Valid Full Name");

            return;

        }

        if (!validEmail(email.value.trim())) {

            alert("Enter Valid Email");

            return;

        }

        if (!validMobile(mobile.value.trim())) {

            alert("Enter Valid Mobile Number");

            return;

        }

        if (password.value.length < 6) {

            alert("Password should contain at least 6 characters");

            return;

        }

        if (password.value !== confirmPassword.value) {

            alert("Passwords do not match");

            return;

        }

        

       const farmer = {
    fullname: fullName.value.trim(),
    email: email.value.trim(),
    mobile: mobile.value.trim(),
    password: password.value
};

localStorage.setItem(
    "agrivision_farmer",
    JSON.stringify(farmer)
);
        /*==============================
          BUTTON LOADING
        ==============================*/

        const btn = signupForm.querySelector(".login-btn");

        btn.disabled = true;

        btn.innerHTML = `
        <i class="fa-solid fa-spinner fa-spin"></i>
        Creating Account...
        `;

        /*==============================
          BACKEND READY
        ==============================*/

        /*
        fetch("http://127.0.0.1:8000/signup",{

            method:"POST",

            headers:{
                "Content-Type":"application/json"
            },

            body:JSON.stringify(farmer)

        })
        */

        setTimeout(() => {

            btn.innerHTML = `
            <i class="fa-solid fa-circle-check"></i>
            Registration Successful
            `;

            btn.style.background = "#16A34A";

            setTimeout(() => {

                window.location.href = "login.html";

            }, 1200);

        }, 1800);

    });

}

/*==================================================
 END
==================================================*/
/*==================================================
 FORGOT PASSWORD SUPPORT
==================================================*/

const forgotForm = document.getElementById("forgotForm");

if (forgotForm) {

    const forgotEmail = document.getElementById("forgotEmail");
    const otp = document.getElementById("otp");
    const newPassword = document.getElementById("newPassword");
    const confirmNewPassword = document.getElementById("confirmNewPassword");

    const toggleNewPassword = document.getElementById("toggleNewPassword");
    const toggleConfirmNewPassword = document.getElementById("toggleConfirmNewPassword");

    /*==============================
      SHOW PASSWORD
    ==============================*/

    if (toggleNewPassword) {

        toggleNewPassword.addEventListener("click", () => {

            if (newPassword.type === "password") {

                newPassword.type = "text";

                toggleNewPassword.classList.replace("fa-eye", "fa-eye-slash");

            } else {

                newPassword.type = "password";

                toggleNewPassword.classList.replace("fa-eye-slash", "fa-eye");

            }

        });

    }

    if (toggleConfirmNewPassword) {

        toggleConfirmNewPassword.addEventListener("click", () => {

            if (confirmNewPassword.type === "password") {

                confirmNewPassword.type = "text";

                toggleConfirmNewPassword.classList.replace("fa-eye", "fa-eye-slash");

            } else {

                confirmNewPassword.type = "password";

                toggleConfirmNewPassword.classList.replace("fa-eye-slash", "fa-eye");

            }

        });

    }

    /*==============================
      EMAIL VALIDATION
    ==============================*/

    function validEmail(email) {

        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    }

    /*==============================
      RESET PASSWORD
    ==============================*/

    forgotForm.addEventListener("submit", function (e) {

        e.preventDefault();

        if (!validEmail(forgotEmail.value.trim())) {

            alert("Please enter a valid email.");

            return;

        }

        if (otp.value.trim().length !== 6) {

            alert("OTP must be 6 digits.");

            return;

        }

        if (newPassword.value.length < 6) {

            alert("Password must be at least 6 characters.");

            return;

        }

        if (newPassword.value !== confirmNewPassword.value) {

            alert("Passwords do not match.");

            return;

        }

        const btn = forgotForm.querySelector(".login-btn");

        btn.disabled = true;

        btn.innerHTML = `
        <i class="fa-solid fa-spinner fa-spin"></i>
        Resetting Password...
        `;

        /*========================================
          BACKEND API READY

        fetch("http://127.0.0.1:8000/forgot-password",{

            method:"POST",

            headers:{
                "Content-Type":"application/json"
            },

            body:JSON.stringify({

                email:forgotEmail.value,

                otp:otp.value,

                password:newPassword.value

            })

        })

        ========================================*/

        setTimeout(() => {

            btn.innerHTML = `
            <i class="fa-solid fa-circle-check"></i>
            Password Reset Successful
            `;

            btn.style.background = "#16A34A";

            setTimeout(() => {

                window.location.href = "login.html";

            }, 1500);

        }, 1800);

    });

}

/*==================================================
 END FORGOT PASSWORD
==================================================*/