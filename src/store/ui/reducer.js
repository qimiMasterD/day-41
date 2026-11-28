import { HIDE_LOADING, SHOW_LOADING } from "./constants";

let initialState = { isLoading: false };

function reducer(state = initialState, action) {
    switch (action.type) {
        case SHOW_LOADING:
            return {
                ...state,
                isLoading: true,
            };
        case HIDE_LOADING:
            return {
                ...state,
                isLoading: false,
            };
        default:
            return state;
    }
}

export default reducer;
