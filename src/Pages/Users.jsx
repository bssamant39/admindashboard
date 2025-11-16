// import React, { useState, useEffect } from "react";
// import { useFilterContext } from "../Context/FilterContext";
// import { useUserContext } from "../Context/AppContext";
// import UserModal from "../Components/UserModal";
// import EditUserModal from "../Components/EditUserModal";
// import SearchFilterBar from "../Components/SearchFilterBar";
// import UserTable from "../Components/UserTable";

// const Users = () => {
//   const { isLoading, isError, users: apiUsers } = useUserContext();
//   const { searchUser, sorting, filter_users, setFilterUsers } =
//     useFilterContext();

//   // LOCAL USERS (merge API + manual add)
//   const [users, setUsers] = useState([]);

//   // Load API users into local state & filter state
//   useEffect(() => {
//     if (apiUsers && apiUsers.length > 0) {
//       setUsers(apiUsers);
//       setFilterUsers(apiUsers);
//     }
//   }, [apiUsers, setFilterUsers]);

//   // -------------------- ADD USER MODAL STATES --------------------
//   const [showModal, setShowModal] = useState(false);
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     city: "",
//   });

//   const [errors, setErrors] = useState({});

//   const handleOpen = () => setShowModal(true);

//   const handleClose = () => {
//     setShowModal(false);
//     setFormData({ name: "", email: "", city: "" });
//     setErrors({});
//   };

//   // ADD NEW USER
//   const handleSubmit = (e) => {
//     e.preventDefault();

//     let newErrors = {};
//     if (!formData.name) newErrors.name = "Name is required";
//     if (!formData.email) newErrors.email = "Email is required";
//     if (!formData.city) newErrors.city = "City is required";

//     if (Object.keys(newErrors).length > 0) return setErrors(newErrors);

//     const newUser = {
//       id: Date.now(),
//       name: formData.name,
//       username: formData.name.toLowerCase().replace(/\s+/g, "_"),
//       email: formData.email,
//       phone: "N/A",
//       address: { street: "N/A", city: formData.city },
//       website: "N/A",
//       company: { name: "N/A" },
//     };

//     const updatedList = [...users, newUser];

//     setUsers(updatedList);
//     setFilterUsers(updatedList); // UPDATE FILTERED LIST

//     handleClose();
//   };

//   // -------------------- EDIT USER MODAL STATES --------------------
//   const [showEditModal, setShowEditModal] = useState(false);
//   const [selectedUser, setSelectedUser] = useState(null);

//   const handleEdit = (user) => {
//     setSelectedUser(user);
//     setShowEditModal(true);
//   };

//   const handleUpdateUser = (updatedUser) => {
//     const updatedList = users.map((u) =>
//       u.id === updatedUser.id ? updatedUser : u
//     );

//     setUsers(updatedList);
//     setFilterUsers(updatedList); // UPDATE FILTERED LIST
//   };

//   // DELETE USER
//   const handleDelete = (id) => {
//     if (window.confirm("Are you sure you want to delete this user?")) {
//       const updatedList = users.filter((u) => u.id !== id);
//       setUsers(updatedList);
//       setFilterUsers(updatedList); // UPDATE FILTERED LIST
//     }
//   };

//   if (isLoading) return <h3 className="text-center mt-5">Loading...</h3>;
//   if (isError)
//     return (
//       <h3 className="text-center text-danger mt-5">Failed to fetch users!</h3>
//     );

//   return (
//     <div className="content-wrapper">
//       {/* TOP BAR */}
//       <section className="content-header">
//         <SearchFilterBar
//           searchUser={searchUser}
//           onAddUser={handleOpen}
//           onSort={sorting}
//         />
//       </section>

//       {/* TABLE SECTION */}
//       <section className="content">
//         <div className="container-fluid">
//           {filter_users.length > 0 ? (
//             <UserTable
//               users={filter_users}
//               onEdit={handleEdit}
//               onDelete={handleDelete}
//             />
//           ) : (
//             <div className="col-12 text-center mt-5 text-muted">
//               <h5>No users found 😕</h5>
//             </div>
//           )}
//         </div>
//       </section>

//       {/* ADD MODAL */}
//       <UserModal
//         show={showModal}
//         onClose={handleClose}
//         onSubmit={handleSubmit}
//         formData={formData}
//         setFormData={setFormData}
//         errors={errors}
//       />

//       {/* EDIT MODAL */}
//       <EditUserModal
//         show={showEditModal}
//         onClose={() => setShowEditModal(false)}
//         userData={selectedUser}
//         onUpdate={handleUpdateUser}
//       />
//     </div>
//   );
// };

// export default Users;
//
import React, { useState, useEffect } from "react";
import { useFilterContext } from "../Context/FilterContext";
import { useUserContext } from "../Context/AppContext";
import UserModal from "../Components/UserModal";
import EditUserModal from "../Components/EditUserModal";
import SearchFilterBar from "../Components/SearchFilterBar";
import UserTable from "../Components/UserTable";

const Users = () => {
  const { isLoading, isError, users: apiUsers } = useUserContext();
  const { searchUser, sorting, filter_users, setFilterUsers } =
    useFilterContext();

  // LOCAL USERS (merge API + manual add)
  const [users, setUsers] = useState([]);
  const [localUsers, setLocalUsers] = useState([]);
  const [deletedIds, setDeletedIds] = useState([]);

  const recomputeCombined = (nextLocalUsers, nextDeletedIds = deletedIds) => {
    const api = Array.isArray(apiUsers) ? apiUsers : [];
    // Filter out deleted API users
    const filteredApi = api.filter((u) => !nextDeletedIds.includes(u.id));

    // Build map by id with API first
    const byId = new Map(filteredApi.map((u) => [u.id, u]));
    // Apply local users (overrides or additions)
    nextLocalUsers.forEach((u) => {
      if (!nextDeletedIds.includes(u.id)) {
        byId.set(u.id, u);
      }
    });

    const combined = Array.from(byId.values());
    setUsers(combined);
    setFilterUsers(combined);
  };

  // Load API users into local state & filter state
  useEffect(() => {
    recomputeCombined(localUsers);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [apiUsers]);

  // -------------------- ADD USER MODAL STATES --------------------
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    username: "",
    email: "",
    city: "",
  });

  const [errors, setErrors] = useState({});

  const handleOpen = () => setShowModal(true);

  const handleClose = () => {
    setShowModal(false);
    setFormData({ name: "", username: "", email: "", city: "" });
    setErrors({});
  };

  // ADD NEW USER
  const handleSubmit = (e) => {
    e.preventDefault();

    let newErrors = {};
    if (!formData.name) newErrors.name = "Name is required";
    if (!formData.username) newErrors.username = "Username is required";
    if (!formData.email) newErrors.email = "Email is required";
    // basic email presence already checked

    // Uniqueness checks (case-insensitive) against combined users
    const desiredUsername = (formData.username || formData.name || "")
      .toString()
      .trim()
      .toLowerCase();
    const desiredEmail = (formData.email || "").toString().trim().toLowerCase();

    if (desiredUsername) {
      const usernameTaken = users.some(
        (u) =>
          (u.username || "").toString().trim().toLowerCase() === desiredUsername
      );
      if (usernameTaken) {
        newErrors.name = newErrors.name || undefined;
        newErrors.username = "Username already exists";
      }
    }

    if (desiredEmail) {
      const emailTaken = users.some(
        (u) => (u.email || "").toString().trim().toLowerCase() === desiredEmail
      );
      if (emailTaken) {
        newErrors.email = "Email already exists";
      }
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const newUser = {
      id: Date.now(),
      name: formData.name,
      username:
        formData.username || formData.name.toLowerCase().replace(/\s+/g, "_"),
      email: formData.email,
      phone: "N/A",
      address: { street: "N/A", city: formData.city },
      website: "N/A",
      company: { name: "N/A" },
    };

    // Update locally persisted users
    const updatedLocal = [...localUsers, newUser];
    setLocalUsers(updatedLocal);

    // Recompute combined list (API + local)
    recomputeCombined(updatedLocal);

    handleClose();
  };

  // -------------------- EDIT USER MODAL STATES --------------------
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);

  const handleEdit = (user) => {
    setSelectedUser(user);
    setShowEditModal(true);
  };

  const handleUpdateUser = (updatedUser) => {
    // Update or create local override so edits persist even for API users
    const existsInLocal = localUsers.some((u) => u.id === updatedUser.id);
    const nextLocal = existsInLocal
      ? localUsers.map((u) =>
          u.id === updatedUser.id ? { ...u, ...updatedUser } : u
        )
      : [...localUsers, { ...updatedUser }];

    setLocalUsers(nextLocal);

    // Recompute combined list (API filtered/merged with local overrides)
    recomputeCombined(nextLocal);
  };

  // DELETE USER
  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      // Remove from local transient users if present
      const nextLocal = localUsers.filter((u) => u.id !== id);
      if (nextLocal.length !== localUsers.length) {
        setLocalUsers(nextLocal);
      }
      // Track deletions so API users are hidden
      const nextDeleted = deletedIds.includes(id)
        ? deletedIds
        : [...deletedIds, id];
      setDeletedIds(nextDeleted);

      recomputeCombined(nextLocal, nextDeleted);
    }
  };

  if (isLoading) return <h3 className="text-center mt-5">Loading...</h3>;
  if (isError)
    return (
      <h3 className="text-center text-danger mt-5">Failed to fetch users!</h3>
    );

  return (
    <div className="content-wrapper">
      <section className="content-header">
        <SearchFilterBar
          searchUser={searchUser}
          onAddUser={handleOpen}
          onSort={sorting}
        />
      </section>
      <section className="content">
        <div className="container-fluid">
          {filter_users.length > 0 ? (
            <UserTable
              users={filter_users}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          ) : (
            <div className="col-12 text-center mt-5 text-muted">
              <h5>No users found 😕</h5>
            </div>
          )}
        </div>
      </section>
      <UserModal
        show={showModal}
        onClose={handleClose}
        onSubmit={handleSubmit}
        formData={formData}
        setFormData={setFormData}
        errors={errors}
      />
      <EditUserModal
        show={showEditModal}
        onClose={() => setShowEditModal(false)}
        userData={selectedUser}
        onUpdate={handleUpdateUser}
      />
    </div>
  );
};

export default Users;
