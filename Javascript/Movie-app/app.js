// let movie_api = "https://www.omdbapi.com/?i=tt3896198&apikey=28ec2c3c";

let movie_api = "https://www.omdbapi.com/?apikey=61e576a4&t=";

let container = document.querySelector("#container");
container.classList.add("hidden");

let title = document.querySelector("#title");
let year = document.querySelector("#year");
let rated = document.querySelector("#rated");
let runTime = document.querySelector("#run-time");
let genre = document.querySelector("#genre");
let director = document.querySelector("#director");
let actors = document.querySelector("#actors");
let plot = document.querySelector("#plot");
let lang = document.querySelector("#lang");
let awards = document.querySelector("#awards");
let ratings = document.querySelector("#ratings");
let metascore = document.querySelector("#metascore");
let poster = document.querySelector("#poster");
let error = document.querySelector("#error");
let suggestion = document.querySelector("#suggestion");

// function removeRating(){
//      suggestion.classList.remove('worthy','avg','boring');
// }

function search() {
    let inputDiv = document.querySelector("#movieName");
    let requestMovie = movie_api + inputDiv.value;
    fetch(requestMovie)
    .then((data) => data.json())
    .then((data) => {
      console.log(data);
      error.innerText = "";
      if (data.Error === "Movie not found!") {
        error.innerText = "Movie not found!";
        container.classList.add("hidden");
      } else {
        container.classList.remove("hidden");
        title.innerText = data.Title;
        year.innerText = data.Year;
        genre.innerText = data.Genre;
        rated.innerText = data.Rated;
        runTime.innerText = data.Runtime;
        plot.innerText = data.Plot;
        actors.innerText = data.Actors;
        director.innerText = data.Director;
        lang.innerText = data.Language;
        awards.innerText = data.Awards;
        ratings.innerText = data.imdbRating + "⭐";
        metascore.innerText = data.Metascore + "🍅";
        poster.src = data.Poster;
        if (data.imdbRating >= 7) {
          suggestion.innerText = "Worth Watching!👍🏼";
          suggestion.classList.add("worthy");
          suggestion.classList.remove('avg','boring');

        } else if (data.imdbRating < 7 && data.imdbRating >= 6) {
          suggestion.innerText = "Onetime watch!👍🏼";
          suggestion.classList.add("avg");
          suggestion.classList.remove('worthy','boring');

        } else {
          suggestion.innerText = "Boring!👎🏼";
          suggestion.classList.add("boring");
          suggestion.classList.remove('avg','worthy');

        }
      }
    })
}


