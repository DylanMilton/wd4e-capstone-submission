const filterMenu = document.querySelector("#filter-menu"); 
const cards = document.querySelectorAll(".js-card");

// Identify category for filtering
function filterItems(event) {
    const selectMenu = event.target;
    const selectedIndex = selectMenu.selectedIndex;
    const selectedCategory = selectMenu.options[selectedIndex];
    const categoryText = selectedCategory.textContent;
    
    // Identify assigned categories for each card
    cards.forEach(card => {
        const cardSubtitle = card.querySelector(".card-subtitle");
        const cardCategory = cardSubtitle.textContent;
        // Hide cards that don't match selected category
        if (cardCategory.includes(categoryText) || categoryText === "Show All") {
            card.classList.remove("d-none");
        } else {
            card.classList.add("d-none");
        }
    });
}

// Trigger filtering when category changed
filterMenu.addEventListener("change", filterItems);