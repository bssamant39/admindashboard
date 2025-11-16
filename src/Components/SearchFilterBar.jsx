import React from "react";

const SearchFilterBar = ({ searchUser, onSort, onAddUser }) => {
  return (
    <div className="container-fluid d-flex justify-content-between align-items-center flex-wrap">
      <h2 className="mb-0">Users</h2>
      <div className="d-flex align-items-center gap-2 mt-2 mt-md-0">
        <input
          type="text"
          className="form-control mr-2"
          placeholder="Search user..."
          style={{ width: "250px" }}
          onChange={(e) => {
            // console.log("Search value:", e.target.value);
            searchUser(e.target.value);
          }}
        />
        <select
          className="form-control mr-2"
          style={{ width: "150px" }}
          onChange={onSort}>
          <option value="name">Name</option>
          <option value="email">Email</option>
        </select>
        <button className="btn btn-primary" onClick={onAddUser}>
          <i className="fas fa-user-plus mr-1"></i> Add User
        </button>
      </div>
    </div>
  );
};

export default SearchFilterBar;
