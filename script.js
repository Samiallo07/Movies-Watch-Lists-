const appTitle = document.getElementById("app-title")
const movieCount = document.getElementById("movie-count")

// select #movie-form        → store in movieForm
const movieForm=document.getElementById("movie-form")
// select #title-input       → store in titleInput
const titleInput=document.getElementById("title-input")
// select #genre-input       → store in genreInput
const genreInput=document.getElementById("genre-input")
// select #movie-list        → store in movieList
const movieList=document.getElementById("movie-list")
// select )#clear-watched-btn → store in clearWatchedBtn
const clearWatchedBtn=document.getElementById("clear-watched-btn")

// select ALL elements with class "filter-btn" using querySelectorAll
//const querySelectorAll=document.querySelectorAll(".filter-btn")
const filterBtns = document.querySelectorAll(".filter-btn");
// store them in filterBtns — you'll loop over them in Phase 6
//part A
appTitle.textContent="My Movie Watchlist"
console.log("Count says:", movieCount.textContent)
movieCount.textContent="0 movies";
//part B
movieCount.classList.add("active-filter")
// .remove() takes it off
movieCount.classList.remove("active-filter")
// .toggle() adds if missing, removes if present — one call does both
movieCount.classList.toggle("active-filter")
movieCount.classList.toggle("active-filter")

//Part C
console.log(titleInput.getAttribute("placeholder"))  // → "Movie title..."
console.log(titleInput.getAttribute("type"))         // → "text"
console.log(titleInput.getAttribute("required"))     // → "" (empty string = it exists)
titleInput.setAttribute("placeholder", "Try: the Matrix")
console.log(titleInput.getAttribute("placeholder"))
titleInput.removeAttribute("required")
titleInput.setAttribute("required", "")
 console.log(titleInput.getAttribute("value"))  // → null (the HTML never had a value attribute)
 console.log(titleInput.value)                 // → whatever you just typed

 movieForm.addEventListener("submit", (event) => {
  // 1. Stop the browser from reloading the page
  //    Without this line, the page refreshes on every submit and you lose everything
  event.preventDefault()

  // 2. Read the movie title from the input — use .value, not getAttribute
  const title = titleInput.value

  // 3. Read the genre the same way
  const genre = genreInput.value

  // 4. Log both values to the console
   console.log(title);
  console.log(genre);
  //    Type a title and genre, submit — confirm you see them in DevTools


// After reading the title and genre (and before form.reset()):

// 1. Call createMovieCard(title, genre) — store the result in a variable
// 2. Append the card to movieList
// 3. // TODO: call updateCount() here — you'll write that function in Phase 6
// 4. Call movieForm.reset()
const movieCard=createMovieCard(title, genre)
movieList.append(movieCard)
updateCount()
 movieForm.reset()
 


  // 5. At the end, reset the form so the inputs are blank for the next entry
  // movieForm.reset()
  //    .reset() clears all inputs in the form at once — no need to blank them one by one

  // 6. Don't build cards yet — that's Phase 4
})
// Part 4
function createMovieCard(title, genre) {
  // 1. Create the outer <li>
  const movieCard=document.createElement("li")
  //    - give it the class "movie-card"
  movieCard.classList.add("movie-card")
  //    - use setAttribute to set data-genre to the genre value
  movieCard.setAttribute("data-genre", genre);

  // 2. Create a <div> for the info section — class "movie-info"
  const movieInfo=document.createElement("div")
  movieInfo.classList.add("movie-info")
  //    Inside it, create two <span> elements:
  //    - one with class "movie-title" — set its textContent to title
  const movieTitle=document.createElement("span")
  movieTitle.classList.add("movie-title")
  movieTitle.textContent=title
  //    - one with class "movie-genre" — set its textContent to genre (show "No genre" if empty)
  const movieGenre=document.createElement("span")
  movieGenre.classList.add("movie-genre")
  movieGenre.textContent=genre || "No genre"
  //    Append both spans into the info div
  movieInfo.append(movieTitle, movieGenre)
  // 3. Create a <div> for the buttons — class "movie-actions"
  const movieActions=document.createElement("div")
  movieActions.classList.add("movie-actions")
  //    Inside it, create two <button> elements:
  const watchBtn=document.createElement("button")
  //    - one with class "watch-btn" — textContent "Mark Watched"
    watchBtn.classList.add("watch-btn")
    watchBtn.textContent="Mark Watched"
  //    - one with class "remove-btn" — textContent "Remove"
const removeBtn=document.createElement("button")
removeBtn.classList.add("remove-btn")
removeBtn.textContent="Remove"
  //    Append both buttons into the actions div
 movieActions.append(watchBtn,removeBtn)
  // 4. Append the info div and actions div into the <li>
  movieCard.append(movieInfo, movieActions)

  // 5. return the card — do NOT append it here
  //    The function's job is to build and return. Appending is the caller's job.
  return movieCard;
}

// After reading the title and genre (and before form.reset()):

// 1. Call createMovieCard(title, genre) — store the result in a variable
// 2. Append the card to movieList
// 3. // TODO: call updateCount() here — you'll write that function in Phase 6
// 4. Call movieForm.reset()
 
//Part 5
// event.target is the button that was clicked
// event.target.closest("li") walks UP the tree and returns the first <li> it finds
// This gives you the whole card, not just the button



movieList.addEventListener("click", (event) => {
// Now you can do card.remove(), card.classList.toggle("watched"), etc.

  // 1. If the click was not on a BUTTON, return early
  //    hint: event.target.tagName === "BUTTON"
  if (event.target.tagName!=="BUTTON") return;
  const movieCard = event.target.closest("li")
  // movieCard.remove();
// movieCard.classList.toggle("watched");
  

  // 2. Get the card the button lives in
  //    hint: event.target.closest("li")
  //const movieCard= event.target.closest("li");


  // 3. Was it the remove button?
  //    - Check: event.target.classList.contains("remove-btn")
  if(event.target.classList.contains("remove-btn")){
  //    - If yes: remove the card from the DOM entirely
  //      hint: card.remove()
          movieCard.remove()
         updateCount()
  //    - // TODO: call updateCount() here — Phase 6
  //    - // TODO: call applyFilter(currentFilter) here — Phase 6
         applyFilter(currentFilter)
  }

  // 4. Was it the watch button?
  //    - Check: event.target.classList.contains("watch-btn")
  if (event.target.classList.contains("watch-btn")){
    movieCard.classList.toggle("watched")
   if (movieCard.classList.contains("watched")) {
      event.target.textContent = "Unmark Watched";
    } else {
      event.target.textContent = "Mark Watched";
    }
    applyFilter(currentFilter)
  }
  //    - If yes: toggle the "watched" class on the card
  //      hint: card.classList.toggle("watched")
  //    - Update the button's textContent based on the new state:
  //      if the card now has .watched → set button text to "Unmark Watched"
  //      if it no longer has .watched → set button text to "Mark Watched"
  //      hint: card.classList.contains("watched") returns true or false
  //    - // TODO: call applyFilter(currentFilter) here — Phase 6

});

// Why do we attach the listener to #movie-list instead of to each button?
// Answer:
//
// What does event.target.closest("li") do?
// Answer:it going to clossest list 

function updateCount() {
  // 1. Query all cards in the list
  //    hint: movieList.querySelectorAll(".movie-card").length
 const count= movieList.querySelectorAll(".movie-card").length
  


  // 2. Update movieCount.textContent
  if (count===1){
    movieCount.textContent="1 movie"
  }
  else{
    movieCount.textContent=`${count} movies`
  }
  //    e.g. "3 movies" or "1 movie" — handle the singular if you want a bonus
}


let currentFilter="all"
function updateFilterButtons(activeFilter) {
  // 1. Loop over filterBtns
  // 2. On each button:
  //    - first remove "active-filter" from every button
  //    - then add it back only to the one whose id matches the active filter
  //      hint: btn.id === "filter-" + activeFilter
filterBtns.forEach((btn)=>{
  btn.classList.remove("active-filter");
  if (btn.id==="filter-"+ activeFilter){
    btn.classList.add("active-filter")
  }
})


}

function applyFilter(filter) {
  // 1. Update the currentFilter variable so the rest of the app knows what's active
  currentFilter=filter;

  // 2. Update which button looks active
  //    hint: call updateFilterButtons(filter)
  updateFilterButtons(filter)

  // 3. Get all cards in the list
  //    hint: movieList.querySelectorAll(".movie-card")
  const movieCard=movieList.querySelectorAll(".movie-card")

  // 4. Loop over every card and decide: show it or hide it?
  movieCard.forEach((movieCard)=> {
    if (filter==="all"){
      movieCard.classList.remove("filtere-out")
    }
    else
      if(filter==="watched"){
        if(movieCard.classList.contains("watched")){
          movieCard.classList.remove("filtere-out")
        }
        else{
          movieCard.classList.add("filtere-out")
        }
      }
        else if(filter==="unwatched"){
          if(movieCard.classList.contains("watched")){
            movieCard.classList.add("filtere-out")
      
            }  else{
            movieCard.classList.remove("filtere-out")
          }
       }
  });
}
  //    if filter === "all"       → show every card
  //    if filter === "watched"   → show cards with .watched, hide the rest
  //    if filter === "unwatched" → show cards without .watched, hide the rest
  //    hint: card.classList.contains("watched") tells you the card's current state
  //    hint: card.classList.add("filtered-out") hides it, .remove("filtered-out") shows it

// The filter-all button calls applyFilter("all")
// The filter-watched button calls applyFilter("watched")
// The filter-unwatched button calls applyFilter("unwatched")

// You can do this with three separate addEventListener calls — one per button
// Or loop over filterBtns and extract the filter name from each button's id
//   hint: btn.id.replace("filter-", "") turns "filter-watched" into "watched"
applyFilter("all")
  applyFilter("watched")
  applyFilter("unwatched")


  clearWatchedBtn.addEventListener("click", () => {
  // 1. Select all cards that currently have the "watched" class
  //    hint: movieList.querySelectorAll(".watched")
  const watchedCard=movieList.querySelectorAll(".watched")
  watchedCard.forEach((movieCard)=>{
    movieCard.remove();
  })

  // 2. Loop over them and call .remove() on each

  // 3. Call updateCount()
  updateCount()

  // 4. Call applyFilter(currentFilter)
  applyFilter(currentFilter)
})

filterBtns.forEach((btn)=>{
  btn.addEventListener("click", ()=>{
    const filter=btn.id.replace("filter-", "");
    applyFilter(filter)
  })
})