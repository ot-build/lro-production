import 'isomorphic-fetch'


export function fetchMarques() {
  return dispatch => {
    dispatch(fetchMarquesBegin());
    return fetch(`${process.env.API_URL}/marques`)
      .then(handleErrors)
      .then(res => res.json())
      .then(result => {
        const marques = result.sort(function (a, b) {
          if (a.Numero > b.Numero) {
              return 1;
          }
          if (a.Numero < b.Numero) {
              return -1;
          }
          return 0;
      });
        dispatch(fetchMarquesSuccess(marques));
        return marques;
      })
      .catch(error => dispatch(fetchMarquesFailure(error)));
  };
}

// Handle HTTP errors since fetch won't.
function handleErrors(response) {
  if (!response.ok) {
    throw Error(response.statusText);
  }
  return response;
}

export const FETCH_MARQUES_BEGIN = 'FETCH_MARQUES_BEGIN';
export const FETCH_MARQUES_SUCCESS = 'FETCH_MARQUES_SUCCESS';
export const FETCH_MARQUES_FAILURE = 'FETCH_MARQUES_FAILURE';

export const fetchMarquesBegin = () => ({
  type: FETCH_MARQUES_BEGIN
});

export const fetchMarquesSuccess = marques => ({
  type: FETCH_MARQUES_SUCCESS,
  payload: { marques }
});

export const fetchMarquesFailure = error => ({
  type: FETCH_MARQUES_FAILURE,
  payload: { error }
});




