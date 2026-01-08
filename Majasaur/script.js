function goToLetter() {
    document.body.classList.remove("fade-in");

    setTimeout(() => {
        window.location.href = "letter.html";
    }, 1000); // matches CSS transition time
}
