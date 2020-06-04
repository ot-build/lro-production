import {
  FETCH_PRODUCTS_BEGIN,
  FETCH_PRODUCTS_SUCCESS,
  FETCH_PRODUCTS_FAILURE,
  FILTER_PRODUCTS,
  FILTER_TAG,
  FILTERED_PRODUCT_ARRAY,
  RESET
} from '../actions/lunettes';

const initialState = {
  items: [],
  filteredProductArray: [],
  loading: false,
  error: null,

  selectedCategorieOptions: [],
  selectedStyleOptions: [],
  selectedMaterialOptions: [],
  selectedCouleurOptions: [],
  selectedFormeOptions: [],
  selectedTailleOptions: [],
  selectedMarqueOptions: [],

  Optique: false,
  Solaire: false,

  Ludique: false,
  Classique: false,
  Mode: false,
  Minimaliste: false,
  Sport: false,
  Habille: false,
  Retro: false,
  Vintage: false,
  Glamour: false,

  Acetate: false,
  Metal: false,
  Bois: false,
  Serpent: false,
  Cuir: false,
  Plastique: false,

  Bleu: false,
  Vert: false,
  Jaune: false,
  Noir: false,
  Orange: false,
  Argentee: false,
  EcailleFoncee: false,
  Creme: false,
  Transparent: false,
  Marron: false,
  Rose: false,
  Rouge: false,
  Doree: false,
  EcailleClaire: false,
  Chrome: false,
  Cuivre: false,
  Gun: false,
  Mate: false,
  Miel: false,
  Nude: false,

  Pantos: false,
  Rectangle: false,
  Carree: false,
  Ronde: false,
  Papillon: false,
  Ovale: false,

  AnneEtValentin: false,
  Blake: false,
  Dabrach: false,
  Gaston: false,
  Lgr: false,
  Mykita: false,
  OliverPeoples: false,
  Theo: false,
  Ww: false,

  Xsmall: false,
  Small: false,
  Medium: false,
  Large: false,

};

export default function productReducer(state = initialState, action) {
  switch (action.type) {
    case FETCH_PRODUCTS_BEGIN:
      // Mark the state as "loading" so we can show a spinner or something
      // Also, reset any errors. We're starting fresh.
      return {
        ...state,
        loading: true,
        error: null
      };

    case FETCH_PRODUCTS_SUCCESS:
      // All done: set loading "false".
      // Also, replace the items with the ones from the server
      return {
        ...state,
        loading: false,
        items: action.payload.products
      };

    case FETCH_PRODUCTS_FAILURE:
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

    case FILTER_PRODUCTS:
      if (action.payload.type === 'Style') {
        var selectedStyleOptions = action.payload.filterArray;
        return {
          ...state,
          selectedStyleOptions,
        };

      }
      else if (action.payload.type === 'Categorie') {
        var selectedCategorieOptions = action.payload.filterArray
        return {
          ...state,
          selectedCategorieOptions
        };
      }

      else if (action.payload.type === 'Materiau') {
        var selectedMaterialOptions = action.payload.filterArray
        return {
          ...state,
          selectedMaterialOptions
        };
      }

      else if (action.payload.type === 'Couleur') {
        var selectedCouleurOptions = action.payload.filterArray
        return {
          ...state,
          selectedCouleurOptions
        };
      }

      else if (action.payload.type === 'Forme') {
        var selectedFormeOptions = action.payload.filterArray
        return {
          ...state,
          selectedFormeOptions
        };
      }

      else if (action.payload.type === 'Taille') {
        var selectedTailleOptions = action.payload.filterArray
        return {
          ...state,
          selectedTailleOptions
        };
      }

      else if (action.payload.type === 'Marque') {
        var selectedMarqueOptions = action.payload.filterArray
        return {
          ...state,
          selectedMarqueOptions
        };
      }


    case FILTERED_PRODUCT_ARRAY:
      return {
        ...state,
        filteredProductArray: action.payload.filteredProductArray
      }

    case RESET:
      return initialState;
    //Always return the initial state

    case FILTER_TAG:
      return Object.assign({}, state, {
        [action.payload.tag]: action.payload.value
      })


    default:
      // ALWAYS have a default case in a reducer
      return state;
  }
}