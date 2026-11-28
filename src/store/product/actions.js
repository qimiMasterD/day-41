import http from "../../utils/http";
import { HIDE_LOADING, SHOW_LOADING } from "../ui/constants";
import { GET_DETAIL, GET_LIST, SET_DETAIL, SET_LIST } from "./constants";

export const getList = () => {
    return async (dispatch) => {
        dispatch({ type: GET_LIST });
        dispatch({ type: SHOW_LOADING });
        try {
            const response = await http.get("/products");
            dispatch(setList(response.data.items));
        } catch (error) {
            console.log(error);
        } finally {
            dispatch({ type: HIDE_LOADING });
        }
    };
};

export const setList = (list) => {
    return {
        type: SET_LIST,
        payload: list,
    };
};

export const getDetail = (slug) => {
    return async (dispatch) => {
        dispatch({ type: GET_DETAIL });
        dispatch({ type: SHOW_LOADING });
        try {
            const response = await http.get(`/products/${slug}`);
            dispatch(setDetail(response.data));
        } catch (error) {
            console.log(error);
        } finally {
            dispatch({ type: HIDE_LOADING });
        }
    };
};

export const setDetail = (detail) => {
    return {
        type: SET_DETAIL,
        payload: detail,
    };
};
