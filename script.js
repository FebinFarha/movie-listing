const API_KEY = "ce95096f";

const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");

const moviesDiv = document.getElementById("movies");
const favoritesDiv = document.getElementById("favorites");

let favorites =
JSON.parse(localStorage.getItem("favorites")) || [];

showFavorites();

searchBtn.addEventListener("click", searchMovie);

async function searchMovie(){

const movie = searchInput.value;

if(movie===""){
alert("Enter movie name");
return;
}

moviesDiv.innerHTML="<h2>Loading...</h2>";

const response = await fetch(
`https://www.omdbapi.com/?apikey=${API_KEY}&s=${movie}`
);

const data = await response.json();

if(data.Response==="False"){
moviesDiv.innerHTML="<h2>No Movies Found</h2>";
return;
}

displayMovies(data.Search);

}

function displayMovies(movies){

moviesDiv.innerHTML="";

movies.forEach(movie=>{

const card=document.createElement("div");

card.className="card";

card.innerHTML=`

<img src="${movie.Poster}" alt="">

<h3>${movie.Title}</h3>

<p>${movie.Year}</p>

<p>${movie.Type}</p>

<button onclick='addFavorite(${JSON.stringify(movie)})'>
Add Favorite
</button>

`;

moviesDiv.appendChild(card);

});

}

function addFavorite(movie){

if(favorites.find(f=>f.imdbID===movie.imdbID))
return;

favorites.push(movie);

localStorage.setItem(
"favorites",
JSON.stringify(favorites)
);

showFavorites();

}

function showFavorites(){

favoritesDiv.innerHTML="";

favorites.forEach(movie=>{

const card=document.createElement("div");

card.className="card";

card.innerHTML=`

<img src="${movie.Poster}" alt="">

<h3>${movie.Title}</h3>

<p>${movie.Year}</p>

<button onclick="removeFavorite('${movie.imdbID}')">
Remove
</button>

`;

favoritesDiv.appendChild(card);

});

}

function removeFavorite(id){

favorites=favorites.filter(movie=>movie.imdbID!==id);

localStorage.setItem(
"favorites",
JSON.stringify(favorites)
);

showFavorites();

}