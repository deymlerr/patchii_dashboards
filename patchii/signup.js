const signupForm = document.querySelector("#signup-form");

signupForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const firstName = document.querySelector("#firstName").value;
    const lastName = document.querySelector("#lastName").value;
    const email = document.querySelector("#email").value;
    const mobileNo = document.querySelector("#mobileNo").value;
    const password = document.querySelector("#password").value;
    const confirmPassword = document.querySelector("#confirmPassword").value;

    // check passwords match
    if (password !== confirmPassword) {
        alert("Passwords do not match.");
        return;
    }

    axios.post("http://localhost:4000/users/register", {
        firstName,
        lastName,
        email,
        mobileNo,
        password
    })
    .then((response) => {
        console.log(response.data);

        alert("Registration successful!");

        // redirect to login page
        window.location.href = "./login.html";
    })
    .catch((error) => {
        console.log(error);

        alert("Registration failed.");
    });
});