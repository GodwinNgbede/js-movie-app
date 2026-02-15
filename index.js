const formEl = document.getElementById("movie-form");

// DARK MODE FUNCTIONALITY
const ball = document.querySelector(".toggle-ball");
const items = document.querySelectorAll(
  ".container, .navbar-brand, .navbar-links, .toggle",
);
ball.addEventListener("click", () => {
  items.forEach((item) => {
    item.classList.toggle("active");
  });
});

function getMovies() {}

formEl.addEventListener("submit", getMovies);
