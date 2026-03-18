import React, { useState, useReducer, useCallback, useMemo } from 'react';
import useFetchPhotos from '../hooks/useFetchPhotos';
import { favouritesReducer, initialState } from '../reducers/favouritesReducer';
import PhotoCard from './PhotoCard';
import SearchBar from './SearchBar';

const Gallery = () => {
  // 1. Custom hook for fetching photos
  const { photos, loading, error } = useFetchPhotos();
  
  // 2. useReducer for managing favourites
  const [favourites, dispatch] = useReducer(favouritesReducer, initialState);
  
  const [searchTerm, setSearchTerm] = useState('');

  // 3. useCallback for search handler (requirement)
  const handleSearch = useCallback((value) => {
    setSearchTerm(value);
  }, []);

  // 4. useMemo for filtering photos (requirement)
  const filteredPhotos = useMemo(() => {
    if (!searchTerm) return photos;
    return photos.filter(photo => 
      photo.author.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [photos, searchTerm]);

  const toggleFavourite = (photo) => {
    const isFav = favourites.some(fav => fav.id === photo.id);
    if (isFav) {
      dispatch({ type: 'REMOVE_FAVOURITE', payload: photo });
    } else {
      dispatch({ type: 'ADD_FAVOURITE', payload: photo });
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-20">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
        <span className="ml-3 text-lg font-medium text-gray-600">Loading photos...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-md mx-auto bg-red-50 border-l-4 border-red-500 p-4 my-8">
        <p className="text-red-700">Error: {error}</p>
        <button 
          onClick={() => window.location.reload()}
          className="mt-2 text-sm font-medium text-red-600 underline"
        >
          Try again
        </button>
      </div>
    );
  }

  return (
    <div>
      <SearchBar searchTerm={searchTerm} setSearchTerm={handleSearch} />
      
      {filteredPhotos.length === 0 ? (
        <div className="text-center py-20 text-gray-500">
          No photos found for "{searchTerm}"
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredPhotos.map(photo => (
            <PhotoCard 
              key={photo.id} 
              photo={photo} 
              isFavourite={favourites.some(fav => fav.id === photo.id)}
              toggleFavourite={toggleFavourite}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Gallery;
