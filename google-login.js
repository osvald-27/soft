document.getElementById('loginForm').addEventListener('submit', function (e) {
    e.preventDefault();
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    console.log('Login attempt:', { email, password });
    alert('Login submitted! Check console for details.');
});
function handleCredentialResponse(response) {
    const idToken = response.credential;

    fetch("http://localhost:3000/google-login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ idToken })
    })
        .then(res => res.json())
        .then(data => {
            if (data.sucess) {
                console.login("Login successful: ", data.user);
            } else {
                console.log("Login failed");
            }
        });
}
