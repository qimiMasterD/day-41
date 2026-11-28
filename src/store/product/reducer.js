import { SET_DETAIL, SET_LIST } from "./constants";

let initialState = { list: [], detail: null };

function reducer(state = initialState, action) {
    switch (action.type) {
        case SET_LIST:
            return {
                ...state,
                list: action.payload,
            };
        case SET_DETAIL:
            return {
                ...state,
                detail: action.payload,
            };
        default:
            return state;
    }
}

export default reducer;
