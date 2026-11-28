import {
    applyMiddleware,
    combineReducers,
    legacy_createStore as createStore,
} from "redux";

import { reducer as productReducer } from "./product";
import { reducer as UiReducer } from "./ui";
import { thunk } from "redux-thunk";
import { logger } from "redux-logger";

const rootReducer = combineReducers({
    product: productReducer,
    ui: UiReducer,
});

const store = createStore(rootReducer, applyMiddleware(thunk, logger));
export default store;
