const formRating = document.getElementById("form-rating");

const options = document.querySelectorAll(".score-button");

const ratingText = document.getElementById("rating-text");

const ratingCard = document.getElementById("rating-card");

const thankYouSection = document.getElementById("thank-you-card");

let selectRating;

options.forEach((button) => {
    button.addEventListener("click", () => {
        const value = button.dataset.value;
        if (value !== undefined) {
            selectRating = value;
            ratingText.textContent = selectRating;

            options.forEach((btn) => btn.classList.remove("active-class"));

            button.classList.add("active-class");
        } else {
            console.warn("Button missing data-value attribute");
        }
    });
});

formRating.addEventListener("submit", (e) => {
    e.preventDefault();

    if (!selectRating) {
        alert("Please select a rating");
        return
    }

    ratingCard.classList.add("hidden-card");
    thankYouSection.classList.remove("hidden-card");
});
