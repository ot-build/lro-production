import {
    FETCH_VERRES_BEGIN,
    FETCH_VERRES_SUCCESS,
    FETCH_VERRES_FAILURE,
    FILTER_VERRES,
    FILTER_TAG_VERRES
  } from '../actions/verres';
  
  const initialState = {
    items: [],
    loading: false,
    error: null,
    Progressifs: false,
    Unifocaux: false,
    Solaires: false,
    Traitements: false    
  };
  
  export default function verresReducer(state = initialState, action) {
    switch (action.type) {
      case FETCH_VERRES_BEGIN:
        // Mark the state as "loading" so we can show a spinner or something
        // Also, reset any errors. We're starting fresh.
        return {
          ...state,
          loading: true,
          error: null
        };
  
      case FETCH_VERRES_SUCCESS:
        // All done: set loading "false".
        // Also, replace the items with the ones from the server
        return {
          ...state,
          loading: false,
          items: action.payload.verres,
        };
  
      case FETCH_VERRES_FAILURE:
        // The request failed. It's done. So set loading to "false".
        // Save the error, so we can display it somewhere.
        // Since it failed, we don't have items to display anymore, so set `items` empty.
        //
        // This is all up to you and your app though:
        // maybe you want to keep the items around!
        // Do whatever seems right for your use case.
        return {
          ...state,
          loading: false,
          error: action.payload.error,
          items: []
        };
  
      case FILTER_VERRES:
      if(action.payload.type === 'style'){
        var selectedStyleOptions = action.payload.filterArray;
        return {
          ...state,
            selectedStyleOptions,
          };
                
      }
      else if(action.payload.type === 'categorie'){
        var selectedCategorieOptions = action.payload.filterArray
        return {
          ...state,          
            selectedCategorieOptions
          };            
      }          
      
  
      case FILTER_TAG_VERRES:
      return Object.assign({}, state, {
        [action.payload.tag]:  action.payload.value
      })
  

     
  
      default:
        // ALWAYS have a default case in a reducer
        return state;
    }
  }