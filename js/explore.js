console.log("explore.js loaded");

var search = document.querySelector("#search");
var checkboxes = document.querySelectorAll(".category-filter input");
var grid = document.querySelector(".beverage-grid");
var cards = document.querySelectorAll(".beverage-grid article");

var resultCount = document.querySelector("#result-count");
var emptyMessage = document.querySelector("#empty-message");

var sortButton = document.querySelector("#sort-z-a");
var resetButton = document.querySelector("#reset");
var isSorted = false;

// Filter
function filterBeverages() {
    var keyword = search.value.trim().toLowerCase();
    var count = 0;

    // Check if any selected
    var hasChecked = false;

    for (var i = 0; i < checkboxes.length; i++) {
        if (checkboxes[i].checked) {
            hasChecked = true;
        }
    }

    // Search and filter beverages
    for (var i = 0; i < cards.length; i++) {

        // Check each card
        var card = cards[i];
        var name = card.querySelector("h3").textContent.toLowerCase();
        var categoryMatch = false;

        if (!hasChecked) {
            categoryMatch = true;
        } else {
            for (var j = 0; j < checkboxes.length; j++) {
                if (checkboxes[j].checked &&
                    card.classList.contains(checkboxes[j].value)) {
                    categoryMatch = true;
                }
            }
        }

        if (name.includes(keyword) && categoryMatch) {
            card.classList.remove("hidden");
            count++;
        } else {
            card.classList.add("hidden");
        }
    }

    // Update result count
    var message = "";

    if (count == 0) {
        message = "No beverages found.";
    } else if (count == 1) {
        message = "1 beverage found.";
    } else {
        message = count + " beverages found.";
    }

    // Update sorting status
    if (isSorted) {
        message += " Sorted Z to A.";
    } else {
        message += " Original order.";
    }

    resultCount.textContent = message;

    // Empty message
    if (count == 0) {
        emptyMessage.textContent = "Try another search or reset your filters.";
    } else {
        emptyMessage.textContent = "";
    }
}

// Search listener
search.addEventListener("input", function() {
    filterBeverages();
});

// Category listener
for (var i = 0; i < checkboxes.length; i++) {
    checkboxes[i].addEventListener("change", function() {
        filterBeverages();
    });
}


// Sort from Z to A
sortButton.addEventListener("click", function() {

    // Copy of the cards array
    var sortedCards = [];

    for (var i = 0; i < cards.length; i++) {
        sortedCards[i] = cards[i];
    }

    sortedCards.sort(function(a, b) {
        var nameA = a.querySelector("h3").textContent.toLowerCase();
        var nameB = b.querySelector("h3").textContent.toLowerCase();

        if (nameA < nameB) {
            return 1;
        } else if (nameA > nameB) {
            return -1;
        } else {
            return 0;
        }
    });

    // Reorder cards in the grid
    for (var i = sortedCards.length - 1; i >= 0; i--) {
        grid.prepend(sortedCards[i]);
    }

    // Update sorting status
    isSorted = true;
    filterBeverages();
});


// Reset filters
resetButton.addEventListener("click", function() {

    // Clear search
    search.value = "";

    for (var i = 0; i < checkboxes.length; i++) {
        checkboxes[i].checked = false;
    }

    // Reorder
    for (var i = cards.length - 1; i >= 0; i--) {
        grid.prepend(cards[i]);
    }

    isSorted = false;
    
    // Update beverages
    filterBeverages();
});


// Read category URL
var results = new URLSearchParams(window.location.search);
var category = results.get("category");

// Select categories
for (var i = 0; i < checkboxes.length; i++) {
    if (checkboxes[i].value == category) {
        checkboxes[i].checked = true;
    }
}

filterBeverages();