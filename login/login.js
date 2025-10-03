document.getElementById('loginForm').addEventListener('submit', function(e){
    e.preventDefault(); // prevent form from submitting

    const email = this.email.value;
    const password = this.password.value;

    // Mock login check (replace with backend API later)
    if(email === "test@example.com" && password === "123456"){
        alert("Login Successful as Organizer!");
        // Redirect based on role
        window.location.href = "dashboard.html";
    } else {
        alert("Invalid email or password!"); 
    }
});
