function togglePassword(inputId, button) {

    const input = document.getElementById(inputId);

    if (input.type === "password") {

        input.type = "text";
        button.textContent = "Hide";

    } else {

        input.type = "password";
        button.textContent = "Show";

    }

}


const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const email =
            document.getElementById("email").value.trim();

        const password =
            document.getElementById("password").value;


        const savedUser =
            localStorage.getItem("careerAIUser");


        if (!savedUser) {

            alert(
                "No account found. Please create an account first."
            );

            return;

        }


        const user =
            JSON.parse(savedUser);


        if (
            email === user.email &&
            password === user.password
        ) {

            localStorage.setItem(
                "careerAILoggedIn",
                "true"
            );


            window.location.href =
                "dashboard.html";

        } else {

            alert(
                "Invalid email or password."
            );

        }

    });

}