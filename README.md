# TrackFinder

TrackFinder is a React music discovery app that lets users search the iTunes catalog by artist, song, or album title. The project focuses on clean state management, form handling, and asynchronous data fetching with `useEffect`.

## Live Demo

Add your deployed link here once the project is published.

## Screenshots

Add screenshots here after deployment or local polish.

## Features

- Search the iTunes catalog by keyword
- Render responsive result cards with artwork, artist, album, and genre
- Prevent full-page refresh on submit
- Display loading and error states during API requests
- Replace previous results with each new search

## Tech Stack

- React
- Vite
- JavaScript
- CSS
- iTunes Search API

## Getting Started

```bash
npm install
npm run dev
```

The app will start locally through Vite. Open the local development URL shown in the terminal.

## Build

```bash
npm run build
```

## Project Structure

```text
src/
  App.jsx
  App.css
  index.css
  components/
    itunesSearch.jsx
```

## What I Practiced

- Managing controlled form inputs with React state
- Triggering searches from form submission
- Using `useEffect` to coordinate side effects from submitted state
- Handling async requests with `try`, `catch`, and `finally`
- Rendering lists from API data

## Future Improvements

- Add audio previews using `previewUrl`
- Add keyboard-friendly filtering and sort options
- Persist recent searches
- Improve empty-state and loading visuals

## Repo Name

Recommended repository name: `trackfinder`

Other solid options:

- `itunes-trackfinder`
- `music-search-react`
- `song-search-app`
