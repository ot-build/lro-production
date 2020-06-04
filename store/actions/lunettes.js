import 'isomorphic-fetch'
const cors = require("cors");

export function fetchProducts(kind) {
  return dispatch => {
    dispatch(fetchProductsBegin());
    return fetch(`${process.env.API_URL}/lunettes`, { mode: 'cors' })
      .then(handleErrors)
      .then(res => res.json())
      .then(products => {
        products = products.filter(oneProduct => {
          if (kind == "Femme" || kind == "Homme") {
            return oneProduct.Genre[0] == "Mixte" || oneProduct.Genre[0] == kind;
          } else {
            return oneProduct.Genre[0] == kind;
          }
        })
        dispatch(fetchProductsSuccess(products));
        return products;
      })
      .catch(error => dispatch(fetchProductsFailure(error)));
  };
}

export function fetchProductsOutlet(kind) {
  return dispatch => {
    dispatch(fetchProductsBegin());
    return fetch(`${process.env.API_URL}/lunettes-outlet`, { mode: 'cors' })
      .then(handleErrors)
      .then(res => res.json())
      .then(products => {
        dispatch(fetchProductsSuccess(products));
        return products;
      })
      .catch(error => dispatch(fetchProductsFailure(error)));
  };
}

// Handle HTTP errors since fetch won't.
function handleErrors(response) {
  if (!response.ok) {
    throw Error(response.statusText);
  }
  return response;
}

export const FETCH_PRODUCTS_BEGIN = 'FETCH_PRODUCTS_BEGIN';
export const FETCH_PRODUCTS_SUCCESS = 'FETCH_PRODUCTS_SUCCESS';
export const FETCH_PRODUCTS_FAILURE = 'FETCH_PRODUCTS_FAILURE';
export const FILTER_PRODUCTS = 'FILTER_PRODUCTS'
export const FILTER_TAG = 'FILTER_TAG'
export const FILTERED_PRODUCT_ARRAY = 'FILTERED_PRODUCT_ARRAY';
export const RESET = 'RESET';



export const fetchProductsBegin = () => ({
  type: FETCH_PRODUCTS_BEGIN
});

export const fetchProductsSuccess = products => ({
  type: FETCH_PRODUCTS_SUCCESS,
  payload: { products }
});

export const fetchProductsFailure = error => ({
  type: FETCH_PRODUCTS_FAILURE,
  payload: { error }
});


export const filterProduct = (type, filterArray) => ({
  type: FILTER_PRODUCTS,
  payload: { type, filterArray }
})


export const filtertag = (tag, value) => ({
  type: FILTER_TAG,
  payload: { tag, value }
})

export const filteredProductArray = (filteredProductArray) => ({
  type: FILTERED_PRODUCT_ARRAY,
  payload: { filteredProductArray }
})

export const reset = () => ({
  type: RESET
});
