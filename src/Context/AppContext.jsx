import React, { createContext, useContext, useEffect, useReducer } from "react";

const AppContext = createContext();

const initialState = {
  isLoading: false,
  isError: false,
  users: [],
};

const reducer = (state, action) => {
  switch (action.type) {
    case "SET_LOADING":
      return { ...state, isLoading: true };

    case "API_DATA":
      return {
        ...state,
        isLoading: false,
        users: Array.isArray(action.payload) ? action.payload : [],
        isError: false,
      };

    case "API_ERROR":
      return { ...state, isLoading: false, isError: true, users: [] };

    default:
      return state;
  }
};

const AppProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  const fetchUsers = async () => {
    dispatch({ type: "SET_LOADING" });
    try {
      const res = await fetch("https://jsonplaceholder.typicode.com/users");

      if (!res.ok) {
        throw new Error("Invalid API URL or Server Error");
      }

      const data = await res.json();

      dispatch({ type: "API_DATA", payload: data });
    } catch (error) {
      console.log("API ERROR:", error.message);
      dispatch({ type: "API_ERROR" });
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <AppContext.Provider value={{ ...state }}>{children}</AppContext.Provider>
  );
};

export const useUserContext = () => useContext(AppContext);
export { AppContext, AppProvider };
