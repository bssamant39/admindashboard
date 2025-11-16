import React, { useState } from "react";

const UserTable = ({ users, onEdit, onDelete }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const usersPerPage = 5;

  // Calculate pagination
  const totalPages = Math.ceil(users.length / usersPerPage);
  const indexOfLast = currentPage * usersPerPage;
  const indexOfFirst = indexOfLast - usersPerPage;
  const currentUsers = users.slice(indexOfFirst, indexOfLast);

  // Change page
  const goToPage = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  return (
    <>
      <div className="table-responsive">
        <table className="table table-bordered table-hover align-middle shadow-sm">
          <thead className="table-primary">
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Username</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Address</th>
              <th>Website</th>
              <th>Company</th>
              <th className="text-center">Actions</th>
            </tr>
          </thead>

          <tbody>
            {currentUsers.length > 0 ? (
              currentUsers.map((user, index) => (
                <tr key={user.id}>
                  <td>{indexOfFirst + index + 1}</td>
                  <td>{user.name}</td>
                  <td>@{user.username}</td>
                  <td>{user.email}</td>
                  <td>{user.phone}</td>
                  <td>
                    {user.address.street}, {user.address.city}
                  </td>
                  <td>{user.website}</td>
                  <td>{user.company.name}</td>

                  <td className="text-center">
                    <button
                      className="btn btn-sm btn-outline-primary me-2"
                      onClick={() => onEdit && onEdit(user)}>
                      <i className="fas fa-edit"></i>
                    </button>

                    <button
                      className="btn btn-sm btn-outline-danger"
                      onClick={() => onDelete && onDelete(user.id)}>
                      <i className="fas fa-trash-alt"></i>
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="9" className="text-center text-muted py-3">
                  No users available
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <nav>
        <div className="d-flex justify-content-end">
          <div className="d-flex justify-content-between align-items-center">
            <div>
              <ul className="pagination mb-0">
                <li
                  className={`page-item ${
                    currentPage === 1 ? "disabled" : ""
                  }`}>
                  <button
                    className="page-link"
                    onClick={() => goToPage(currentPage - 1)}>
                    Previous
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <ul className="pagination mb-0">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                  (page) => (
                    <li
                      key={page}
                      className={`page-item ${
                        page === currentPage ? "active" : ""
                      }`}>
                      <button
                        className="page-link"
                        onClick={() => goToPage(page)}>
                        {page}
                      </button>
                    </li>
                  )
                )}
              </ul>
            </div>

            <div>
              <ul className="pagination mb-0">
                <li
                  className={`page-item ${
                    currentPage === totalPages ? "disabled" : ""
                  }`}>
                  <button
                    className="page-link"
                    onClick={() => goToPage(currentPage + 1)}>
                    Next
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
};

export default UserTable;
