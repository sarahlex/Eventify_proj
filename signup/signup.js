document.getElementById('signupForm').addEventListener('submit', function(e){
    e.preventDefault(); // prevent form from submitting

    const name = this.name.value;
    const email = this.email.value;
    const phone = this.phone.value;
    const password = this.password.value;
    const role = this.role.value;

    // For now, just mock saving data
    console.log("User Signed Up:");
    console.log({ name, email, phone, password, role });

    alert("Sign Up Successful! You can now login.");
    this.reset();
    window.location.href = "login.html"; // redirect to login page
});