const username = document.getElementById("name").value;
const email = document.getElementById("email");
const number = document.getElementById("number");
const passwordField = document.getElementById("password");
const CpasswordField = document.getElementById("Cpassword").value;
const form_variable = document.getElementById("myform");

const name_error = document.getElementById("name_error");

const email_error = document.getElementById("email_error");

const number_error = document.getElementById("number_error");

const password_errorField = document.getElementById("password_error");

const Cpassword_errorField = document.getElementById("Cpassword_error");


form_variable.addEventListener("submit",(event)=>
{

    event.preventDefault();
    

    if(username === " ")
    {
        name_error.innerText = "USER NAME IS REQUIRED.";
        return false;
    }


    const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]/;

    if(emailPattern.test(email))
    {
        email_error.innerText = "E-MAIL YOU HAVE ENTERED IS NOT A VALID E-MAIL ADDRESS.";
        return false;
    }

    const numberPattern = /^\d{10}$/;

    if(!number.value.match(numberPattern))
        {
            number_error.innerText = "Please enter a valid phone number";
            return false;
        }

    if(passwordField.innerText.length >= 5)
        {
            password_errorField.innerText = "PASSWORD MUST BE OF MINIMUM LENGTH OF FIVE.";
            return false;
        }

    if(passwordField === CpasswordField)
    {
        Cpassword_errorField.innerText = "PASSWORD DID NOT MATCH";
    }
    
    else
    {
        alert("Form submitted successfully!");
    }

})

