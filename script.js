document.addEventListener("mousemove", (event) => {
    const object = document.querySelector(".magnifying-glass");

    object.style.left = (event.clientX - 50) + "px";
    object.style.top = (event.clientY - 50) + "px";

    const hoverOver = Object.fromEntries(
        ["website", "drawing", "map", "list", "song"].map(id => {
            const el = document.getElementById(id);
            const rect = el.getBoundingClientRect();
            const hover = document.elementFromPoint(
                rect.left + rect.width / 2,
                rect.top + rect.height / 2
            )?.id === "mg"
            return [id, hover];
        })
    );
    
    const shortlisted = Object.entries(hoverOver).filter(
        ([key, value]) => value === true
    );
    if (shortlisted.length > 0) {
        document.getElementById(shortlisted[0][0]).classList.add("big");
    } else {
        document.querySelectorAll(".big").forEach(el => {
            el.classList.remove("big");
        });
    }
});