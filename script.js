class SimpleJokeTeller {

    constructor() {
        this.jokeText = document.getElementById("joke-text");
        this.jokeTranslation = document.getElementById("joke-translation");
        this.jokeCount = document.getElementById("joke-count");
        this.jokeCategory = document.querySelector(".joke-category span");

        this.getJokeBtn = document.getElementById("get-joke-btn");
        this.favoriteBtn = document.getElementById("favorite-btn");
        this.shareBtn = document.getElementById("share-btn");
        this.languageSelect = document.getElementById("lang");

        this.totalJokesEl = document.getElementById("total-jokes");
        this.favoritesEl = document.getElementById("favorites");
        this.todayJokesEl = document.getElementById("today-jokes");

        this.favoritesList = document.getElementById("favorites-list");
        this.toast = document.getElementById("toast");

        this.jokes = [
            {
                hindi: "Teacher: Agar tumhare paas 4 ladoo ho aur main 2 kha loon?",
                english: "Teacher: If you have 4 sweets and I eat 2?",
                category: "School"
            },
            {
                hindi: "Dost: Tum itne chup kyun ho? Main: Recharge khatam hai!",
                english: "Friend: Why are you silent? Me: No recharge!",
                category: "Friends"
            },
            {
                hindi: "Doctor: Exercise roz karo. Patient: Mobile uthana bhi?",
                english: "Doctor: Exercise daily. Patient: Does lifting mobile count?",
                category: "Health"
            }
        ];

        this.currentIndex = 0;
        this.total = 0;
        this.today = 0;
        this.favorites = [];

        this.init();
    }

    init() {
        this.showJoke();
        this.getJokeBtn.onclick = () => this.showJoke();
        this.favoriteBtn.onclick = () => this.addFavorite();
        this.languageSelect.onchange = () => this.updateLanguage();
    }

    showJoke() {
        this.currentIndex = Math.floor(Math.random() * this.jokes.length);
        this.total++;
        this.today++;
        this.updateLanguage();
        this.updateStats();
        this.showToast("New joke loaded 😂");
    }

    updateLanguage() {
        const joke = this.jokes[this.currentIndex];
        const lang = this.languageSelect.value;

        if (lang === "hindi") {
            this.jokeText.textContent = joke.hindi;
            this.jokeTranslation.style.display = "none";
        } else if (lang === "english") {
            this.jokeText.textContent = joke.english;
            this.jokeTranslation.style.display = "none";
        } else {
            this.jokeText.textContent = joke.hindi;
            this.jokeTranslation.textContent = joke.english;
            this.jokeTranslation.style.display = "block";
        }

        this.jokeCategory.textContent = joke.category;
        this.jokeCount.textContent = this.total;
    }

    addFavorite() {
        const joke = this.jokes[this.currentIndex];
        this.favorites.push(joke);
        this.favoritesEl.textContent++;
        this.renderFavorites();
        this.showToast("Added to favorites ❤️");
    }

    renderFavorites() {
        this.favoritesList.innerHTML = "";
        this.favorites.forEach(j =>
            this.favoritesList.innerHTML += `<div class="favorite-item">${j.hindi}</div>`
        );
    }

    updateStats() {
        this.totalJokesEl.textContent = this.total;
        this.todayJokesEl.textContent = this.today;
    }

    showToast(msg) {
        this.toast.textContent = msg;
        this.toast.classList.add("show");
        setTimeout(() => this.toast.classList.remove("show"), 2500);
    }
}

document.addEventListener("DOMContentLoaded", () => new SimpleJokeTeller());
