const loginForm = document.querySelector("#login-form");

loginForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const email = document.querySelector("#email").value;
    const password = document.querySelector("#password").value;

    axios.post("http://localhost:4000/users/login", {
        email,
        password
    })
    .then((response) => {

        console.log(response.data);

        // save token
        localStorage.setItem("token", response.data.access);

        alert("Login successful!");

        // redirect
        window.location.href = "./dashboards.html";
    })
    .catch((error) => {

        console.log(error.response);

        alert("Invalid email or password");
    });
});

document.getElementById("google-btn").addEventListener("click", () => {
    window.location.href = "http://localhost:4000/users/google";
});