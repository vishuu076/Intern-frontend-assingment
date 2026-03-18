# Photo Gallery Web App

A simple React photo gallery application built with **React + Vite + Tailwind CSS**.  
The app fetches photos from the Picsum Photos API, displays them in a responsive grid, allows real-time search by author name, and lets users mark photos as favourites.

## Features

- Fetches 30 photos from the Picsum Photos API
- Shows loading and error states
- Responsive photo grid
  - 1 column on mobile
  - 2 columns on tablet
  - 4 columns on desktop
- Real-time search filter by author name
- Favourites functionality using `useReducer`
- Favourites persist after page refresh using `localStorage`
- Custom hook for API fetching logic
- Uses `useCallback` and `useMemo`

## Tech Stack

- React
- Vite
- Tailwind CSS

## Project Structure

```bash
src
├── components
│   ├── Gallery.jsx
│   ├── PhotoCard.jsx
│   └── SearchBar.jsx
├── hooks
│   └── useFetchPhotos.js
├── reducers
│   └── favouritesReducer.js
├── App.jsx
└── main.jsx