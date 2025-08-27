// login Functionality
document.getElementById('loginBtn').addEventListener('click', function(e){
    e.preventDefault();
    const mobileNumber = 12345678910;
    const passNumber = 1234;

    const mobileNumberValue = document.getElementById('mob-num').value
    const mobileNumberValueConverted = parseInt(mobileNumberValue);
    
    const passNumberValue = document.getElementById('pass-num').value
    const passNumberValueConverted = parseInt(passNumberValue);

    if(mobileNumberValueConverted === mobileNumber && passNumberValueConverted === passNumber){
        window.location.href="./home.html";
    }
    else(
        alert("Invalid Cadentials")
    )
})

