const filterReducer = (state, action) => {
  switch (action.type) {
    case "LOAD_FILTER_USERS":
      return {
        ...state,
        filter_users: [...action.payload],
        all_users: [...action.payload],
      };

    case "SEARCH_USER":
      const searchText = action.payload.toLowerCase();
      const filteredUsers = state.all_users.filter((user) =>
        user.name.toLowerCase().includes(searchText)
      );
      return { ...state, filter_users: filteredUsers };

    case "GET_SORT_VALUE":
      return { ...state, sorting_value: action.payload };

    case "SORTING_USERS":
      const { sorting_value, filter_users } = state;
      let sortedUsers = [...filter_users];

      if (sorting_value === "name") {
        sortedUsers.sort((a, b) => a.name.localeCompare(b.name));
      } else if (sorting_value === "email") {
        sortedUsers.sort((a, b) => a.email.localeCompare(b.email));
      }

      return { ...state, filter_users: sortedUsers };

    case "SET_FILTER_USERS":
      return {
        ...state,
        filter_users: [...action.payload],
        all_users: [...action.payload],
      };

    default:
      return state;
  }
};

export default filterReducer;
