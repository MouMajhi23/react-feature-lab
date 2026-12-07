# MovieMania

A React movie browser that searches the [OMDb API](https://www.omdbapi.com/), shows a film’s details, and keeps a personal watchlist with ratings and averages.

Search for a title, open a result, rate it, and add it to the list. The right panel switches between the watchlist and the selected movie. Press Escape or the back button to return to the list.

## Features

- Search starts after three characters and shows a result count in the navbar.
- In-flight searches are cancelled with `AbortController` when the query changes.
- Loading and error states cover failed requests and titles OMDb does not return.
- Selecting a movie loads plot, cast, director, runtime, and IMDb rating, and sets the browser tab to that title.
- A 10-star rating is required before a movie can be added. Movies already on the watchlist cannot be added again.
- The watchlist summary shows how many films you have logged, plus average IMDb rating, average user rating, and average runtime.
- Movies can be removed from the watchlist.

## Getting started

You need a free API key from [omdbapi.com/apikey.aspx](https://www.omdbapi.com/apikey.aspx).

Set the same key in both places the app reads it:

- `src/App.js` — search requests (`KEY`)
- `src/components/SelectedMovie/SelectedMovie.jsx` — detail requests (`KEY`)

```bash
cd movie
npm install
npm start
```

The app runs at [http://localhost:3000](http://localhost:3000).

## Scripts

| Command | What it does |
| --- | --- |
| `npm start` | Development server with hot reload |
| `npm test` | Jest in watch mode |
| `npm run build` | Production build in `build/` |

## How the UI is put together

`App` owns search query, results, errors, the selected movie id, and the watched list. The navbar and the two panels are composed with `children`.

| Piece | Role |
| --- | --- |
| `Navbar` | Logo, search input, and result count |
| Left `Box` | Loader, error message, or the search results |
| Right `Box` | Watch summary and list, or the selected movie |
| `SelectedMovie` | Fetches one title by IMDb id, star rating, and “add to watchlist” |
| `Review` | Hoverable star rating used on the detail view |

Watched movies live in React state for the current session. Refreshing the page clears the list.

#### please note : i kept app-1.js as well here, so that you can play around local data. 