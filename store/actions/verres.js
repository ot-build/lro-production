import 'isomorphic-fetch'


export function fetchVerres() {
  return dispatch => {
    dispatch(fetchVerresBegin());
    return fetch(`${process.env.API_URL}/verres`)
      .then(handleErrors)
      .then(res => res.json())
      .then(verres => {
        dispatch(fetchVerresSuccess(verres));
        return verres;
      })
      .catch(error => dispatch(fetchVerresFailure(error)));
  };
}

// Handle HTTP errors since fetch won't.
function handleErrors(response) {
  if (!response.ok) {
    throw Error(response.statusText);
  }
  return response;
}

export const FETCH_VERRES_BEGIN = 'FETCH_VERRES_BEGIN';
export const FETCH_VERRES_SUCCESS = 'FETCH_VERRES_SUCCESS';
export const FETCH_VERRES_FAILURE = 'FETCH_VERRES_FAILURE';
export const FILTER_VERRES = 'FILTER_VERRES'
export const FILTER_TAG_VERRES = 'FILTER_TAG_VERRES'


export const fetchVerresBegin = () => ({
  type: FETCH_VERRES_BEGIN
});

export const fetchVerresSuccess = verres => ({
  type: FETCH_VERRES_SUCCESS,
  payload: { verres }
});

export const fetchVerresFailure = error => ({
  type: FETCH_VERRES_FAILURE,
  payload: { error }
});


export const filterVerres = (type,filterArray) => ({
  type: FILTER_VERRES,
  payload: { type, filterArray }
})


export const filtertagVerres = (tag, value) => ({  
  type: FILTER_TAG_VERRES,
  payload: { tag, value }
})


