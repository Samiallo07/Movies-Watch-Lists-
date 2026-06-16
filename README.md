# Movie Watchlist

Movie Watchlist is a small browser app for keeping track of movies you want to watch and movies you have already watched.

## What It Does

- Add a movie title and an optional genre.
- See the total number of movies in the list.
- Mark movies as watched or unwatched.
- Remove individual movies from the list.
- Filter the list by all, unwatched, or watched movies.
- Clear all watched movies at once.

## Files

- `index.html` contains the page structure.
- `styles.css` controls the layout, colors, spacing, buttons, and movie card design.
- `script.js` handles the app behavior, including adding movies, updating the count, filtering, marking watched movies, and removing movies.

## How To Run

Open `index.html` in a web browser.

No installation is needed because the project uses plain HTML, CSS, and JavaScript.

## How To Use

1. Type a movie title in the title input.
2. Optionally type a genre.
3. Click **Add Movie**.
4. Use **Mark Watched** to move a movie into the watched state.
5. Use the filter buttons to switch between all movies, unwatched movies, and watched movies.
6. Click **Clear Watched** to remove every watched movie from the list.

## Project Goal

This project is a practice app for learning DOM manipulation in JavaScript. It uses common beginner-friendly concepts such as:

- Selecting elements with `getElementById` and `querySelectorAll`.
- Creating HTML elements with `document.createElement`.
- Adding and removing CSS classes.
- Handling form submissions and click events.
- Updating the page without refreshing the browser.
