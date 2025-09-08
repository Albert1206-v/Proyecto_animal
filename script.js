function toggleTheme() {
    document.body.classList.toggle("dark");
}

document.addEventListener("DOMContentLoaded", () => {
    const button = document.createElement("button");
    button.textContent = "Cambiar tema";
    button.onclick = toggleTheme;
    document.body.appendChild(button);
});