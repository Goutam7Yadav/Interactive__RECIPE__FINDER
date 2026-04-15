/*garvnit -  cf9796eff2be4183a15254fc5e82b274*/
/*goutam -   993d65413e534553be2a7d5afc6a29d7*/
/*ajendra -  e1ead90fd2ea418fa29d1d518cc9d913*/
/*261bdee267bc48049d04d2664cf2fb0b*/

const apiKey = "261bdee267bc48049d04d2664cf2fb0b";

// Sidebar toggle
function showSidebar(){
  document.querySelector('.sidebar').style.display = 'flex';
}
function hideSidebar() {
  document.querySelector('.sidebar').style.display = 'none';
}


// Fetch recipes
function getRecipes() {
  const query = document.getElementById("search").value.trim();
  const diet = document.getElementById("diet").value;
  const cuisine = document.getElementById("cuisine").value;
  const ingredient = document.getElementById("ingredient").value;

  let url = `https://api.spoonacular.com/recipes/complexSearch?apiKey=${apiKey}&number=50`;

  if (query) url += `&query=${encodeURIComponent(query)}`;
  if (diet && diet !== "non-vegetarian") url += `&diet=${diet}`;
  if (cuisine) url += `&cuisine=${cuisine}`;
  if (ingredient) url += `&includeIngredients=${ingredient}`;

  document.getElementById("results").innerHTML = "<p>Searching recipes...</p>";

  fetch(url)
    .then(res => res.json())
    .then(data => displayResults(data.results))
    .catch(err => {
      console.error("Error fetching recipes:", err);
      document.getElementById("results").innerHTML = `<p style="color:red;">Failed to load recipes. Please try again.</p>`;
    });
}

// Display results
function displayResults(recipes) {
  const resultsContainer = document.getElementById("results");
  resultsContainer.innerHTML = "";

  if (!recipes || recipes.length === 0) {
    resultsContainer.innerHTML = `
      <p>No recipes found. Try broader keywords like <b>Chicken</b>, <b>Paneer</b>, <b>Rice</b>, or <b>Pasta</b>.</p>
    `;
    return;
  }

  recipes.forEach(recipe => {
    const card = document.createElement("div");
    card.className = "recipe-card";
    card.innerHTML = `
      <img src="${recipe.image}" alt="${recipe.title}" class="recipe-img"/>
      <h3>${recipe.title}</h3>
      <!--  Redirect to your own recipe detail page -->
      <a href="recipe.html?id=${recipe.id}">View Recipe</a>
      <!--  New Save to Favourite button -->
      <button onclick="saveFavourite(${recipe.id}, '${recipe.title.replace(/'/g, "\\'")}', '${recipe.image}')">
        Save to Favourite ❤️
      </button>
    `;
    resultsContainer.appendChild(card);
  });
}

// Save to Favourite function
function saveFavourite(id, title, image) {
  const user = localStorage.getItem("loggedInUser");
  if (!user) {
    alert("Please login to save favourites!");
    window.location.href = "Login_HOme.html";
    return;
  }

  // Get existing favourites for this user
  let favourites = JSON.parse(localStorage.getItem(user + "_favourites")) || [];

  // Prevent duplicates
  if (favourites.some(fav => fav.id === id)) {
    alert("This recipe is already in your favourites!");
    return;
  }

  // Add new favourite
  favourites.push({ id, title, image });
  localStorage.setItem(user + "_favourites", JSON.stringify(favourites));

  alert("Recipe saved to favourites!");
}

// Wire up Search button
document.getElementById("search-btn").addEventListener("click", getRecipes);

// Allow pressing Enter in search bar
document.getElementById("search").addEventListener("keypress", function(event) {
  if (event.key === "Enter") {
    getRecipes();
  }
});