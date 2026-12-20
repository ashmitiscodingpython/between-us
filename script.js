let clicked = false;

document.addEventListener("click", (event) => {
    clicked = !clicked;
    document.dispatchEvent(new Event("mousemove"));
})

document.addEventListener("mousemove", (event) => {
    const magnifyingGlass = document.querySelector(".magnifying-glass");

    const stage = document.querySelector(".stage");
    if (!clicked) {
        stage.className = "stage";
        magnifyingGlass.style.left = (event.clientX - 50) + "px";
        magnifyingGlass.style.top = (event.clientY - 50) + "px";
    }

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
        if (clicked) { stage.classList.add("open-" + shortlisted[0][0]); }
    } else {
        const hasClass = [...stage.classList].some(
            className => className.startsWith("open-")
        );
        if (clicked && !hasClass) {
            clicked = false;
        }
        document.querySelectorAll(".big").forEach(el => {
            el.classList.remove("big");
        });
    }

    if (!clicked) {
        const opened_ = [...stage.classList].find(
            className => className.startsWith("open-")
        );
        const opened = opened_?.substring(5);
        magnifyingGlass.style.left = getComputedStyle(document.getElementById(opened)).left;
        magnifyingGlass.style.top = getComputedStyle(document.getElementById(opened)).top;
    }
});