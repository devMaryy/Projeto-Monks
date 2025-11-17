// VERIFICAÇÃO DE SEGURANÇA

const n1 = Math.floor(Math.random() * 51);
const n2 = Math.floor(Math.random() * 51);

document.querySelector(".num1").innerText = n1;
document.querySelector(".num2").innerText = n2;

const form = document.getElementById("secureForm");
const inputAnswer = document.getElementById("securityAnswer");
const msg = document.getElementById("msg");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const userAnswer = Number(inputAnswer.value);

    if (userAnswer !== n1 + n2) {
        msg.textContent = "Resposta incorreta. Tente novamente.";
        msg.style.color = "red";
    } else {
        msg.textContent = "Resposta correta!";
        msg.style.color = "green";
    }
});


// MENU MOBILE

const mobileBtn = document.querySelector(".menu-mobile");
const navUl = document.querySelector("nav ul");

mobileBtn.addEventListener("click", () => {
    mobileBtn.classList.toggle("active");
    navUl.classList.toggle("open");
});


