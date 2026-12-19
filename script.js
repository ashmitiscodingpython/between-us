document.addEventListener("mousemove", (event) => {
    const object = document.querySelector(".magnifying-glass");

    object.style.left = event.clientX + "px";
    object.style.top = event.clientY + "px";
});