// Search for meals using TheMealDB API.
const form = document.getElementById('searchForm');
const statusText = document.getElementById('searchStatus');
const results = document.getElementById('results');

if (form) {
  form.addEventListener('submit', function (event) {
    event.preventDefault();
    const query = document.getElementById('mealQuery').value.trim();
    results.replaceChildren();
    if (query === '') {
      statusText.textContent = 'Please enter a meal name.';
      return;
    }
    const button = form.querySelector('button');
    button.disabled = true;
    statusText.textContent = 'Loading recipes...';
    fetch('https://www.themealdb.com/api/json/v1/1/search.php?s=' + encodeURIComponent(query))
      .then(function (response) {
        if (!response.ok) throw new Error('Request failed');
        return response.json();
      })
      .then(function (data) {
        if (!data.meals || data.meals.length === 0) {
          statusText.textContent = 'No recipes found. Try another meal name.';
          return;
        }
        statusText.textContent = data.meals.length + ' recipes found.';
        data.meals.forEach(showMeal);
      })
      .catch(function () {
        statusText.textContent = 'Unable to load recipes. Please try again.';
      })
      .finally(function () { button.disabled = false; });
  });
}

// Create a Bootstrap card for each meal.
function showMeal(meal) {
  const column = document.createElement('div');
  column.className = 'col-12 col-md-6 col-lg-4';
  column.innerHTML = '<article class="card recipe-card"><img class="card-img-top" loading="lazy" alt=""><div class="card-body"><h2 class="h5"></h2><p class="text-muted"></p><details><summary class="btn btn-warning">View Recipe</summary><h3 class="h6 mt-3">Ingredients</h3><ul></ul><h3 class="h6">Instructions</h3><p class="instructions"></p></details></div></article>';
  const photo = column.querySelector('img');
  photo.src = meal.strMealThumb;
  photo.alt = meal.strMeal;
  column.querySelector('h2').textContent = meal.strMeal;
  column.querySelector('.text-muted').textContent = [meal.strCategory, meal.strArea].filter(Boolean).join(' · ');
  for (let i = 1; i <= 20; i++) {
    const ingredient = meal['strIngredient' + i];
    if (ingredient && ingredient.trim()) {
      const item = document.createElement('li');
      item.textContent = ((meal['strMeasure' + i] || '') + ' ' + ingredient).trim();
      column.querySelector('ul').appendChild(item);
    }
  }
  column.querySelector('.instructions').textContent = meal.strInstructions || 'No instructions available.';
  results.appendChild(column);
}

// Validate the contact form. No backend is used.
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', function (event) {
    event.preventDefault();
    const status = document.getElementById('contactStatus');
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    if (!name || !email || !message) {
      status.textContent = 'Please complete all fields.';
      return;
    }
    status.textContent = 'Thank you! Your form passed validation. This demo does not send messages.';
    contactForm.reset();
  });
}
