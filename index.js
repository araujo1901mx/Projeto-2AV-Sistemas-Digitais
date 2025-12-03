const topBtn = document.getElementById("topBtn");

window.onscroll = function() {
    if (window.scrollY > 300) {
        topBtn.style.display = "block";
    } else {
        topBtn.style.display = "none";
    }
};

topBtn.onclick = function() {
    window.scrollTo({ top: 0, behavior: "smooth" });
};

const btn = document.getElementById("darkModeBtn");
const body = document.body;

btn.addEventListener("click", () => {
    body.classList.toggle("dark-mode");


    if (body.classList.contains("dark-mode")) {
        btn.textContent = "Modo Claro";
    } else {
        btn.textContent = "Modo Escuro";
    }
});