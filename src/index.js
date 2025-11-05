const moviesListElement = document.getElementById('movies-list');
const searchInput = document.getElementById('search');
const yearInput = document.getElementById('year');
const searchButton = document.getElementById('search-btn');
const resetButton = document.getElementById('reset-btn');

const API_KEY = '7b173b25';
const API_URL_BASE = `https://www.omdbapi.com/?apikey=${API_KEY}&s=`;

const debounce = (callback, delay = 600) => {
  let timerId;
  return (...args) => {
    clearTimeout(timerId);
    timerId = setTimeout(() => callback(...args), delay);
  };
};

const getData = async (query, year = '') => {
  if (!query) return;
  moviesListElement.innerHTML = `<p class="loading">Loading...</p>`;
  try {
    let url = `${API_URL_BASE}${encodeURIComponent(query)}`;
    if (year) url += `&y=${encodeURIComponent(year)}`;
    console.log('Fetch URL:', url);

    const response = await fetch(url);
    if (!response.ok) throw new Error(`Network response was not ok (${response.status})`);

    const data = await response.json();
    console.log('OMDb response:', data);

    if (data.Response === 'True' && Array.isArray(data.Search) && data.Search.length) {
      renderMovies(data.Search);
    } else {
      moviesListElement.innerHTML = `<p class="no-results">No results found.</p>`;
    }
  } catch (error) {
    console.error('Fetch error:', error);
    moviesListElement.innerHTML = `<p class="no-results">Error loading data. Check console.</p>`;
  }
};

const renderMovies = (movies) => {
  moviesListElement.innerHTML = '';
  movies.forEach(({ Poster, Title, Year, Type }) => {
    const item = document.createElement('div');
    item.classList.add('movie');

    const image = document.createElement('img');
    image.classList.add('movie__image');
    image.src = Poster && Poster !== 'N/A' ? Poster : 'img/no-image.png';
    image.alt = `${Title} (${Year})`;

    const info = document.createElement('div');
    info.classList.add('movie__info');

    const titleEl = document.createElement('h3');
    titleEl.textContent = Title;

    const yearEl = document.createElement('p');
    yearEl.textContent = `${Year} • ${Type}`;

    info.append(titleEl, yearEl);
    item.append(image, info);
    moviesListElement.append(item);
  });
};

const inputSearchHandler = () => {
  const searchQuery = searchInput.value.trim();
  const yearValue = yearInput.value.trim();
  if (searchQuery.length >= 3) {
    getData(searchQuery, yearValue);
  } else if (searchQuery.length > 0) {
    moviesListElement.innerHTML = `<p class="no-results">Type at least 3 characters...</p>`;
  } else {
    moviesListElement.innerHTML = '';
  }
};

searchButton.addEventListener('click', () => {
  const searchQuery = searchInput.value.trim();
  const yearValue = yearInput.value.trim();
  getData(searchQuery, yearValue);
});

resetButton.addEventListener('click', () => {
  searchInput.value = '';
  yearInput.value = '';
  moviesListElement.innerHTML = '';
});

searchInput.addEventListener('input', debounce(inputSearchHandler, 600));



