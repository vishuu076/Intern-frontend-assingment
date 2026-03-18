import React from 'react';

const PhotoCard = ({ photo, isFavourite, toggleFavourite }) => {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
      <div className="relative h-60">
        <img 
          src={photo.download_url} 
          alt={photo.author} 
          className="w-full h-full object-cover"
          loading="lazy"
        />
        <button
          onClick={() => toggleFavourite(photo)}
          className={`absolute top-3 right-3 p-2 rounded-full bg-white/80 backdrop-blur-sm transition-colors ${
            isFavourite ? 'text-red-500' : 'text-gray-400 hover:text-red-400'
          }`}
          title={isFavourite ? "Remove from favourites" : "Add to favourites"}
        >
          <svg 
            xmlns="http://www.w3.org/2000/svg" 
            className="h-6 w-6" 
            fill={isFavourite ? "currentColor" : "none"} 
            viewBox="0 0 24 24" 
            stroke="currentColor"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth={2} 
              d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" 
            />
          </svg>
        </button>
      </div>
      <div className="p-4">
        <p className="text-sm text-gray-500">Author</p>
        <h3 className="font-semibold text-gray-800 truncate">{photo.author}</h3>
      </div>
    </div>
  );
};

export default PhotoCard;
