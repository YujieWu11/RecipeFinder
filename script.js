// Basic form interaction only. Recipe searching will be added later.
const form = document.getElementById('searchForm');
const statusText = document.getElementById('searchStatus');

if (form) {
  form.addEventListener('submit', function (event) {
    event.preventDefault();
    const query = document.getElementById('mealQuery').value.trim();

    if (query === '') {
      statusText.textContent = 'Please enter a meal name.';
    } else {
      statusText.textContent = 'You entered: ' + query + '. Recipe searching will be added in the next stage.';
    }
  });
}
