import {
    HOME_ANIMATION_COUNT,

  } from '../actions/homeanimation';
  
  const initialState = {
    count: 0, 
  };
  
  export default function homeReducer(state = initialState, action) {
    switch (action.type) {
      case HOME_ANIMATION_COUNT:
        // Mark the state as "loading" so we can show a spinner or something
        // Also, reset any errors. We're starting fresh.
        return {
          ...state,
         count: action.payload.count,
        };
  
     
      default:
        // ALWAYS have a default case in a reducer
        return state;
    }
  }