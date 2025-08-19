document.getElementById('registrationForm').addEventListener('submit', function(event) {
    event.preventDefault();
    const regUsername = document.getElementById('regUsername').value;
    const regPassword = document.getElementById('regPassword').value;
  
    // You can add code here to handle registration, like sending data to a server
    console.log('Registration successful:', regUsername);
  });
  
  document.getElementById('loginForm').addEventListener('submit', function(event) {
    event.preventDefault();
    const loginUsername = document.getElementById('loginUsername').value;
    const loginPassword = document.getElementById('loginPassword').value;
  
    // You can add code here to handle login, like checking credentials on a server
    console.log('Login successful:', loginUsername);
  });