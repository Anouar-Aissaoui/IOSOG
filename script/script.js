document.addEventListener("DOMContentLoaded", () => {
    const searchInput = document.getElementById("searchInput");
    const appsGrid = document.getElementById("appsGrid");
    const appCards = appsGrid.getElementsByClassName("app-card");

    searchInput.addEventListener("input", () => {
        const query = searchInput.value.toLowerCase();
        Array.from(appCards).forEach((card) => {
            const appName = card.dataset.name.toLowerCase();
            card.style.display = appName.includes(query) ? "block" : "none";
        });
    });
});
