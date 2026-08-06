const button = document.getElementById("btnLogin");

button.addEventListener("click", login);

async function login(){

    const username = document.getElementById("username").value;

    const password = document.getElementById("password").value;

    const response = await fetch("http://localhost:3000/api/login",{

        method:"POST",

        headers:{
            "Content-Type":"application/json"
        },

        body:JSON.stringify({

            username,

            password

        })

    });

    const data = await response.json();

    if (data.success) {

        localStorage.setItem("user", JSON.stringify(data.user));

        window.location.href = "books.html";

    } else {

        document.getElementById("message").textContent = data.message;

    }

}