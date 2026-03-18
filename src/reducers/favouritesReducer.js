export const initialState = JSON.parse(localStorage.getItem('favourites')) || [];

export const favouritesReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_FAVOURITE': {
      const newState = [...state, action.payload];
      localStorage.setItem('favourites', JSON.stringify(newState));
      return newState;
    }
    case 'REMOVE_FAVOURITE': {
      const newState = state.filter(photo => photo.id !== action.payload.id);
      localStorage.setItem('favourites', JSON.stringify(newState));
      return newState;
    }
    default:
      return state;
  }
};
