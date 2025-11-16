import { createContext, useContext, useEffect, useReducer } from "react";
import { useUserContext } from "./AppContext";
import reducer from "../Reducer/FilterReducer";

const FilterContext = createContext();

const initialState = {
  filter_users: [],
  all_users: [],
  sorting_value: "name",
};

const FilterProvider = ({ children }) => {
  const { users } = useUserContext();
  const [state, dispatch] = useReducer(reducer, initialState);

  // Load API users into filter context
  useEffect(() => {
    if (users && users.length > 0) {
      dispatch({ type: "LOAD_FILTER_USERS", payload: users });
    }
  }, [users]);

  // Search user
  const searchUser = (query) => {
    dispatch({ type: "SEARCH_USER", payload: query });
  };

  // Sorting
  const sorting = (e) => {
    const value = e.target.value;
    dispatch({ type: "GET_SORT_VALUE", payload: value });
    dispatch({ type: "SORTING_USERS" });
  };

  // Update users inside filter context after Add/Edit/Delete
  const setFilterUsers = (updatedUsers) => {
    dispatch({ type: "SET_FILTER_USERS", payload: updatedUsers });
  };

  return (
    <FilterContext.Provider
      value={{
        ...state,
        searchUser,
        sorting,
        setFilterUsers,
      }}>
      {children}
    </FilterContext.Provider>
  );
};
export const useFilterContext = () => useContext(FilterContext);
export { FilterProvider };
